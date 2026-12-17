# Swerep: PowerShell — системные скрипты.
param([ValidateSet("startup","shutdown-check","update")][string]$Action = "startup")

switch ($Action) {
    "startup"        { Write-Host "[PowerShell] проверка системы" }
    "shutdown-check" { Write-Host "[PowerShell] проверка перед выключением" }
    "update"         { Write-Host "[PowerShell] обновление модулей" }
}