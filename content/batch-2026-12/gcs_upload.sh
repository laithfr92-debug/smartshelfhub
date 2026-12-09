#!/bin/bash
# usage: gcs_upload.sh <file> <signed_url>  (resumable upload to a vidIQ signed URL)
set -eu
F="$1"; U="$2"; N=$(wc -c < "$F" | tr -d ' ')
L=$(curl -sS -D - -o /dev/null -X POST -H "x-goog-resumable: start" -H "x-upload-content-type: video/mp4" -H "x-upload-content-length: $N" -H "Content-Length: 0" "$U" | tr -d '\r' | grep -i '^location:' | sed 's/^[^:]*: *//')
[ -n "$L" ] || { echo "no upload location"; exit 1; }
C=$(curl -sS -o /dev/null -w "%{http_code}" -X PUT -H "Content-Type: video/mp4" -T "$F" "$L")
echo "status $C"
