#!/usr/bin/env bash
# Rebuild the public résumé PDFs locally.
set -euo pipefail
resume_dir="$(cd -- "$(dirname -- "$0")" && pwd)"

build_resume() {
  local source="$1"
  local output="$2"
  shift 2
  pandoc "$resume_dir/$source" \
    --metadata-file="$resume_dir/style_public.yaml" \
    --pdf-engine=xelatex -o "$resume_dir/../public/$output" "$@"
}

build_resume resume_daniel_cardenas.md resume.pdf
build_resume resume_applied_ai_remote_latam.md resume-latam-en.pdf -V papersize=a4
build_resume resume_daniel_cardenas_es.md resume-es.pdf -V papersize=a4
