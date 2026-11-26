#!/usr/bin/env bash
set -euo pipefail

src=""
out_dir=""
archive_dir=""
width="1000"
quality="78"
move_originals="false"

usage() {
  cat <<'USAGE'
Usage:
  optimize_to_webp.sh --src <file-or-dir> --out <dir> [--archive <dir>] [--width 1000] [--quality 78] [--move-originals]

Compress PNG/JPG/JPEG images to WebP using cwebp. Output filenames are ASCII-safe and suffixed with the target width.
USAGE
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --src) src="${2:-}"; shift 2 ;;
    --out) out_dir="${2:-}"; shift 2 ;;
    --archive) archive_dir="${2:-}"; shift 2 ;;
    --width) width="${2:-}"; shift 2 ;;
    --quality) quality="${2:-}"; shift 2 ;;
    --move-originals) move_originals="true"; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown argument: $1" >&2; usage >&2; exit 2 ;;
  esac
done

if [[ -z "$src" || -z "$out_dir" ]]; then
  usage >&2
  exit 2
fi

if ! command -v cwebp >/dev/null 2>&1; then
  echo "cwebp is required. Install libwebp first." >&2
  exit 1
fi

mkdir -p "$out_dir"
if [[ "$move_originals" == "true" ]]; then
  if [[ -z "$archive_dir" ]]; then
    echo "--archive is required with --move-originals" >&2
    exit 2
  fi
  mkdir -p "$archive_dir"
fi

slugify() {
  local name="$1"
  local base ext
  base="${name%.*}"
  ext="${name##*.}"
  base="$(printf '%s' "$base" | iconv -f UTF-8 -t ASCII//TRANSLIT 2>/dev/null || printf '%s' "$base")"
  base="$(printf '%s' "$base" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//')"
  if [[ -z "$base" ]]; then
    base="$(date +%Y%m%d%H%M%S)"
  fi
  printf '%s' "$base"
}

process_file() {
  local input="$1"
  local ext base output
  ext="$(printf '%s' "${input##*.}" | tr '[:upper:]' '[:lower:]')"
  case "$ext" in
    jpg|jpeg|png) ;;
    *) return 0 ;;
  esac

  base="$(slugify "$(basename "$input")")"
  output="$out_dir/${base}-${width}.webp"
  cwebp -quiet -q "$quality" -m 6 -resize "$width" 0 "$input" -o "$output"
  printf '%s -> %s\n' "$input" "$output"

  if [[ "$move_originals" == "true" ]]; then
    mv "$input" "$archive_dir/$(basename "$input")"
  fi
}

if [[ -d "$src" ]]; then
  while IFS= read -r -d '' file; do
    process_file "$file"
  done < <(find "$src" -maxdepth 1 -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) -print0 | sort -z)
elif [[ -f "$src" ]]; then
  process_file "$src"
else
  echo "Source does not exist: $src" >&2
  exit 1
fi
