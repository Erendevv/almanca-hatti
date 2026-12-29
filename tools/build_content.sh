#!/bin/bash
# Builds www/content.js (German), www/content-en.js, www/content-ru.js from content/ and reports thin units.
cd "$(dirname "$0")/.."
build(){ local out=$1; shift; { echo "var CUR=window.CUR={};"; for f in "$@"; do cat "$f"; echo; done; } > "$out"; }
build www/content.js $(ls content/s*.js | sort)
[ -n "$(ls content/en/*.js 2>/dev/null)" ] && build www/content-en.js $(ls content/en/*.js | sort)
[ -n "$(ls content/ru/*.js 2>/dev/null)" ] && build www/content-ru.js $(ls content/ru/*.js | sort)
for f in www/content.js www/content-en.js www/content-ru.js; do [ -f "$f" ] || continue; echo "== $f"
node -e '
global.window={};eval(require("fs").readFileSync(process.argv[1],"utf8"));
let n=0,seen={};for(const [k,v] of Object.entries(window.CUR)){let c=0;v.forEach((u,ui)=>{let uniq=0;if(!u.t||!u.tip)console.log("NOMETA",k,ui);for(const [de,tr] of u.items){if(!de||!tr)console.log("BAD",k,ui,de);if(!seen[de]){seen[de]=1;uniq++}}c+=uniq;if(uniq<10)console.log("SHORT",k,ui,u.t,uniq)});console.log(k,v.length,"units",c,"unique items");n+=c}console.log("total",n)' "$f"; done
