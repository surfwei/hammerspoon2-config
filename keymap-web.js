/** 同步执行 hs2 客户端，向运行中的 Hammerspoon 发送命令。 */
const { execFileSync } = require('node:child_process')

/**
 * 执行一条 Hammerspoon IPC 命令并返回去除首尾空白的回复。
 * @param {string} command 发给已运行实例的 JavaScript 命令。
 * @returns {string} Hammerspoon 的回复。
 */
function ipc(command) {
  return execFileSync('hs2', ['--no-prompt'], { input: `${command}\n`, encoding: 'utf8', timeout: 5000 }).trim()
}

try {
  /** 已在运行的服务也由本次前台命令管理。 */
  const message = ipc('startKeymapWeb()')
  if (!message.startsWith('已请求开启：') && !message.startsWith('已开启：')) {
    console.error(message || '无法启动配置服务。')
    process.exitCode = 1
  } else {
    /** 保持前台命令运行，直到终端收到结束信号。 */
    let foreground = setInterval(() => {}, 60_000)
    /** 结束前台保活并请求关闭配置服务，不停止键盘监听。 */
    function stop(signal) {
      if (!foreground) return
      clearInterval(foreground)
      foreground = undefined
      try {
        const message = ipc('stopKeymapWeb()')
        if (signal !== 'SIGHUP') console.log(message)
      }
      catch { console.error('无法通过 hs2 停止配置服务。'); process.exitCode = 1 }
    }
    for (const signal of ['SIGINT', 'SIGHUP', 'SIGTERM']) process.on(signal, stop)
    console.log(`${message}（按 Ctrl+C 或关闭终端标签来停止服务）`)
  }
} catch (error) {
  console.error('无法启动配置服务，请确认 Hammerspoon 2 已开启且 hs2 可用。', error.message)
  process.exitCode = 1
}
