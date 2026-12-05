"""Fingerprint the inputs used to build the unsigned iOS archive."""
import hashlib
import subprocess
import sys

revision = sys.argv[1] if len(sys.argv) > 1 else "HEAD"
paths = subprocess.check_output(["git","ls-tree","-rz",revision]).split(b"\0")
inputs = []
roots = (b"app/",b"components/",b"data/",b"hooks/",b"lib/",b"mobile/",b"public/images/pet-v1/",
         b"public/images/home/",b"public/mascot/",b"types/",b"test-stubs/")
for row in filter(None,paths):
    path = row.split(b"\t",1)[1]
    if (b"/" not in path or path.startswith(roots)) and not path.startswith(b"mobile/tests/store-shots/"):
        inputs.append(row)
workflow = subprocess.check_output(["git","show",revision+":.github/workflows/ios104-store-shots.yml"])
step = workflow.split(b"      - name: Build the ordinary unsigned simulator app",1)[1]
recipe = step.split(b"        run: |\n",1)[1].split(b"      - uses: actions/upload-artifact",1)[0]
print(hashlib.sha256(b"\0".join(inputs)+recipe).hexdigest())
