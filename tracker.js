const http = require('http')
const { execSync } = require('child_process')

const CODING_APPS = new Set([
  'code.exe', 'cursor.exe', 'windsurf.exe',
  'webstorm.exe', 'sublime_text.exe',
  'notepad++.exe', 'devenv.exe'
])

const WEB_APPS = new Set([
  'chrome.exe', 'firefox.exe', 'msedge.exe',
  'brave.exe', 'opera.exe', 'opera_gx.exe',
  'vivaldi.exe'
])

const COMMUNICATION_APPS = new Set([
  'discord.exe', 'slack.exe', 'teams.exe',
  'thunderbird.exe', 'outlook.exe',
  'zoom.exe', 'telegram.exe'
])

function getActiveProcess() {
  try {
    const script = `
      Add-Type @"
      using System;
      using System.Runtime.InteropServices;
      public class Win32 {
        [DllImport("user32.dll")]
        public static extern IntPtr GetForegroundWindow();
        [DllImport("user32.dll")]
        public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);
      }
"@
      $hwnd = [Win32]::GetForegroundWindow()
      $pid = 0
      [Win32]::GetWindowThreadProcessId($hwnd, [ref]$pid) | Out-Null
      (Get-Process -Id $pid -ErrorAction SilentlyContinue).Name
    `
    const result = execSync(
      `powershell -command "${script.replace(/\n/g, ' ')}"`,
      { encoding: 'utf8', timeout: 2000 }
    ).trim().toLowerCase() + '.exe'
    return result
  } catch {
    return null
  }
}

function categorize(processName) {
  if (!processName) return 'inactivity'
  if (CODING_APPS.has(processName)) return 'coding'
  if (WEB_APPS.has(processName)) return 'web'
  if (COMMUNICATION_APPS.has(processName)) return 'communication'
  return 'inactivity'
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET')
  res.setHeader('Content-Type', 'application/json')

  if (req.url === '/active-category') {
    const processName = getActiveProcess()
    const category = categorize(processName)
    res.end(JSON.stringify({
      category,
      process: processName,
      updatedAt: Date.now()
    }))
  } else {
    res.writeHead(404)
    res.end(JSON.stringify({ error: 'Not found' }))
  }
})

server.listen(8000, () => {
  console.log('Tracker running on http://localhost:8000/active-category')
})
