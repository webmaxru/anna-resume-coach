"""Extract an mbox patch from a GitHub issue body.

The patch sits between a line that is exactly four backticks followed by 'patch'
and the next line that is exactly four backticks. Reads ISSUE_BODY from the
environment (never from shell interpolation) and writes the patch to argv[1].
"""
import os
import sys

body = os.environ.get("ISSUE_BODY", "").replace("\r\n", "\n").replace("\r", "\n")
out, inside, found = [], False, False
for line in body.split("\n"):
    if not inside and line.strip() == "````patch":
        inside, found = True, True
        continue
    if inside and line.strip() == "````":
        break
    if inside:
        out.append(line)
if not found or not out:
    sys.exit("No patch block found. Expected a block starting with ````patch and ending with ````.")
with open(sys.argv[1], "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(out) + "\n")

