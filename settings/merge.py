"""Merge settings/permissions.json into a Claude settings file, keeping what is already there."""
import json, os, sys
src, dst = sys.argv[1], sys.argv[2]
new = json.load(open(src))
cur = json.load(open(dst)) if os.path.exists(dst) and os.path.getsize(dst) else {}
p, np_ = cur.setdefault("permissions", {}), new["permissions"]
p.setdefault("defaultMode", np_["defaultMode"])  # only if unset, so a later choice sticks
for k in ("allow", "ask", "deny"):
    lst = p.setdefault(k, [])
    lst += [r for r in np_[k] if r not in lst]
env = cur.setdefault("autoMode", {}).setdefault("environment", [])
if "$defaults" not in env: env.insert(0, "$defaults")
env += [e for e in new["autoMode"]["environment"] if e not in env]
tmp = dst + ".tmp"
json.dump(cur, open(tmp, "w"), indent=2); os.replace(tmp, dst)
print("claude-setup: merged permissions into %s (%d allow, %d ask, %d deny)" % (dst, len(p["allow"]), len(p["ask"]), len(p["deny"])))
