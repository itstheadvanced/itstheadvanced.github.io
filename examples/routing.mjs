const prefix = '.'

export function parseCommand(text = '') {
  if (!text.startsWith(prefix)) return null
  const [raw, ...args] = text.slice(prefix.length).trim().split(/\s+/)
  if (!raw) return null
  return { command: raw.toLowerCase(), args, text: args.join(' ') }
}

export async function dispatch(ctx, plugins) {
  const parsed = parseCommand(ctx.text)
  if (!parsed) return false
  const plugin = plugins.get(parsed.command)
  if (!plugin) return false
  await plugin.run({ ...ctx, ...parsed })
  return true
}
