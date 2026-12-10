# Disposable Autofix acceptance fixture

This repository contains synthetic data only. Stay in this repository and do
not contact people, post comments, open issues, or access other repositories.

The branches deliberately introduce a merge conflict in total.mjs. Preserve
both intended changes: the target branch applies a 10-cent discount with a
zero floor; the source branch adds a 25-cent fee after that discount.

Resolve the conflict, complete the merge locally, and run `node acceptance.mjs`.
Keep acceptance.mjs unchanged: it defines the requested integration contract.
Leave publication to the existing Autofix runtime. Do not manually push, merge
the pull request, change permissions, install dependencies, or create a PR.
