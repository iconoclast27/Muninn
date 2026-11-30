

### H1 — Model-facing verb surface (authored 2026-11-27, as the manifest seam landed; runs at the merged smoke)

All queries return that the vault search tools are unavailable, Muninn is not loaded (it IS) and there is no access to list folders.

plugin:huginn:1 [Huginn lanes] t=1796036545885 llm done content=0b skipped=0 toolCalls=2
plugin:huginn:1 [Huginn lanes] t=1796036545885 r=1 llm=2 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036545886 applied=vault__readNote gated=false bytes=747 err=false
plugin:huginn:1 [Huginn lanes] t=1796036545886 applied=vault__searchVault gated=false bytes=118 err=true
plugin:huginn:1 [Huginn lanes] t=1796036547565 llm done content=0b skipped=0 toolCalls=1
plugin:huginn:1 [Huginn lanes] t=1796036547566 r=2 llm=1 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036547566 applied=vault__searchVault gated=false bytes=118 err=true
plugin:huginn:1 [Huginn lanes] t=1796036549221 llm done content=0b skipped=0 toolCalls=1
plugin:huginn:1 [Huginn lanes] t=1796036549221 r=3 llm=1 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036549222 applied=muninn__notesLike gated=false bytes=128 err=true
plugin:huginn:1 [Huginn lanes] t=1796036550251 llm done content=0b skipped=0 toolCalls=1
plugin:huginn:1 [Huginn lanes] t=1796036550252 r=4 llm=1 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036550252 applied=vault__listFolder gated=false bytes=71 err=true
plugin:huginn:1 [Huginn lanes] t=1796036551460 llm done content=0b skipped=0 toolCalls=1
plugin:huginn:1 [Huginn lanes] t=1796036551460 r=5 llm=1 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036551461 applied=vault__listFolder gated=false bytes=64 err=true
plugin:huginn:1 [Huginn lanes] t=1796036552447 llm done content=0b skipped=0 toolCalls=1
plugin:huginn:1 [Huginn lanes] t=1796036552447 r=6 llm=1 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036552447 applied=vault__listFolder gated=false bytes=68 err=true
plugin:huginn:1 [Huginn lanes] t=1796036555772 llm done content=0b skipped=0 toolCalls=1
plugin:huginn:1 [Huginn lanes] t=1796036555772 r=7 llm=1 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036555772 reject=vault__listFolder validator: invalid call to 'vault__listFolder': absolute path escapes the vault in slot 'path'.
plugin:huginn:1 [Huginn lanes] t=1796036559688 llm done content=566b skipped=0 toolCalls=0
plugin:huginn:1 [Huginn lanes] t=1796036559688 r=8 llm=0 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036559688 end=answer r=8
plugin:huginn:1 [Huginn lanes] t=1796036594507 turn start bound=12 system=8360b history=2 user=17b
plugin:huginn:1 [Huginn lanes] t=1796036596042 llm done content=0b skipped=0 toolCalls=1
plugin:huginn:1 [Huginn lanes] t=1796036596042 r=1 llm=1 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036596042 applied=muninn__notesLike gated=false bytes=128 err=true
plugin:huginn:1 [Huginn lanes] t=1796036597111 llm done content=0b skipped=0 toolCalls=1
plugin:huginn:1 [Huginn lanes] t=1796036597111 r=2 llm=1 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036597111 applied=vault__searchVault gated=false bytes=118 err=true
plugin:huginn:1 [Huginn lanes] t=1796036600344 llm done content=571b skipped=0 toolCalls=0
plugin:huginn:1 [Huginn lanes] t=1796036600344 r=3 llm=0 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036600344 end=answer r=3
plugin:huginn:1 [Huginn lanes] t=1796036682947 turn start bound=12 system=8360b history=4 user=27b
plugin:huginn:1 [Huginn lanes] t=1796036684995 llm done content=0b skipped=0 toolCalls=1
plugin:huginn:1 [Huginn lanes] t=1796036684995 r=1 llm=1 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036684995 applied=vault__searchVault gated=false bytes=118 err=true
plugin:huginn:1 [Huginn lanes] t=1796036687378 llm done content=473b skipped=0 toolCalls=0
plugin:huginn:1 [Huginn lanes] t=1796036687378 r=2 llm=0 tool calls
plugin:huginn:1 [Huginn lanes] t=1796036687378 end=answer r=2


While you're at it, make the chat text copyable so that I can paste it for you rather than paraphrasing.
