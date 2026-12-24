# Anota, uma vez por dia, quantas vezes o instalador do Lince foi baixado (soma de todos os Releases).
# Roda no GitHub (.github/workflows/contar-downloads.yml) e grava em docs/data/downloads.json, que o painel do site lê.
# O GitHub só informa o total; o painel calcula os downloads de cada dia pela diferença entre um dia e o anterior.
import datetime
import json
import os
import sys
import urllib.error
import urllib.request

HISTORY = os.path.join("docs", "data", "downloads.json")


def read_releases(repo, token):
    releases = []
    page = 1
    while True:
        url = "https://api.github.com/repos/" + repo + "/releases?per_page=100&page=" + str(page)
        request = urllib.request.Request(url, headers={"Accept": "application/vnd.github+json", "User-Agent": "lince-contador"})
        if token:
            request.add_header("Authorization", "Bearer " + token)

        with urllib.request.urlopen(request, timeout=30) as response:
            batch = json.load(response)

        releases.extend(batch)
        if len(batch) < 100:
            return releases

        page += 1


def read_history():
    if not os.path.exists(HISTORY):
        return []

    try:
        with open(HISTORY, encoding="utf-8") as file:
            return json.load(file)
    except ValueError as error:
        # arquivo estragado: guarda uma cópia e recomeça, para não perder o que dá para recuperar à mão
        print("Histórico ilegível (" + str(error) + "); copiado para downloads.json.com-erro e recomeçado", file=sys.stderr)
        os.replace(HISTORY, HISTORY + ".com-erro")
        return []


def main():
    # RELEASES_REPO: o repositório público dos instaladores; sem ele, usa o próprio repositório da tarefa
    repo = os.environ.get("RELEASES_REPO", "")
    if not repo:
        repo = os.environ.get("GITHUB_REPOSITORY", "")

    token = os.environ.get("GITHUB_TOKEN", "")
    if not repo:
        print("Defina RELEASES_REPO ou GITHUB_REPOSITORY (dono/repositório).", file=sys.stderr)
        return 1

    try:
        releases = read_releases(repo, token)
    except urllib.error.URLError as error:
        print("Não deu para falar com o GitHub: " + str(error), file=sys.stderr)
        return 1

    total = 0
    versions = {}
    for release in releases:
        count = 0
        for asset in release.get("assets", []):
            if asset["name"].lower().endswith(".exe"):
                count += asset["download_count"]

        versions[release["tag_name"]] = count
        total += count

    today = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")
    entry = {"date": today, "total": total, "versions": versions}
    history = read_history()
    if history and history[-1].get("date") == today:
        history[-1] = entry
    else:
        history.append(entry)

    os.makedirs(os.path.dirname(HISTORY), exist_ok=True)
    temporary = HISTORY + ".tmp"
    with open(temporary, "w", encoding="utf-8") as file:
        json.dump(history, file, ensure_ascii=False, indent=1)
        file.write("\n")

    os.replace(temporary, HISTORY)
    print(today + ": " + str(total) + " downloads no total")
    return 0


if __name__ == "__main__":
    sys.exit(main())
