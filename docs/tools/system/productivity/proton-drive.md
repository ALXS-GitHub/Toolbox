---
description: "End-to-end encrypted cloud storage, where PayLedger keeps a copy of my documents."
url: "https://proton.me/drive"
status: active
kind: service
platforms: [windows, macos, android, ios, web]
image: proton_drive.svg
sidebar_position: 7
---

# Proton Drive

Proton Drive is cloud storage from Proton, the company behind Proton Mail. What sets it apart is that files are
**encrypted on the device before they leave it**: Proton only ever stores data it cannot read. That is the reason I use
it, and the only thing I put there is the kind of document I would never hand over in clear to an ordinary cloud.

## What I use it for

It holds the off-machine copy of [PayLedger](/projects/payledger), my app for payslips, taxes and paperwork. PayLedger
stays the reference and keeps everything locally; it simply writes a readable copy of my documents, sorted by category
and year, plus a backup of its data, into a folder that the Proton Drive desktop app keeps in sync. PayLedger itself
has no network code: the upload is entirely Proton's job, and it catches up on its own if its app was closed.

The result is the two things that were missing: a copy somewhere other than one disk, and my documents within reach
from the phone, wherever I am.

## Why not an ordinary cloud

The same folder in a regular cloud drive would put ID scans and tax notices in clear on a third-party server, one
account breach away from identity theft. A password manager such as [1Password](/tools/system/productivity/1password)
also stores files with end-to-end encryption, but it is built for a handful of attachments, not for a whole archive
with folders. Proton Drive does both: real encryption and a real file tree.

The trade-off is the flip side of that encryption: no third-party service, AI assistant included, can read these files
through Proton. Anything that works on them runs on my own machine.
