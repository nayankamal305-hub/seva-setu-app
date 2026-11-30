#!/bin/sh
# Build www/ from the web app source (checked out in ./src). The UI ships inside the app; only API calls go to the server.
set -e
SRC=src/app/static
rm -rf www && mkdir -p www/static
cp -r $SRC/. www/static/
ROOT="$1"; API="$2"
sed "s#__BASE__#$API#g" $SRC/$ROOT > www/index.html
[ -f $SRC/index.html ] && [ "$ROOT" != "index.html" ] && sed "s#__BASE__#$API#g" $SRC/index.html > www/app.html || true
[ -f $SRC/seva-dash.html ] && cp $SRC/seva-dash.html www/dashboard.html || true
[ -f $SRC/seva-op.html ] && cp $SRC/seva-op.html www/op.html || true
sed "s#__API__#$API#g" shim.js > www/shim.js
for f in www/*.html www/static/*.js; do
  sed -i -e 's#href="/app"#href="/app.html"#g' -e 's#href="/dashboard"#href="/dashboard.html"#g' -e 's#href="/op"#href="/op.html"#g' \
         -e "s#href=\"/p/#target=\"_blank\" href=\"$API/p/#g" -e 's#href="/admin"#href="'"$API"'/admin" target="_blank"#g' \
         -e '/rel="manifest"/s#<link rel="manifest"[^>]*>##' "$f"
done
for f in www/*.html; do sed -i '0,/<head>/s##<head><script src="/shim.js"></script>#' "$f"; done

cp native.js www/native.js
for f in www/*.html; do sed -i 's#</body>#<script src="/native.js"></script></body>#' "$f"; done
