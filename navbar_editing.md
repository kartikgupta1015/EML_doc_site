Get-ChildItem *.html | ForEach-Object {
  (Get-Content $_ -Raw) -replace '</nav>\s*</aside>', '  <a class="nav-item" href="features.html">Features</a>`n</nav>`n</aside>' |
  Set-Content $_
}
