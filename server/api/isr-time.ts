let cachedData: any = null
let lastGenerated = 0
const TTL = 10 * 1000

export default defineEventHandler((event) => {
  const now = Date.now()

  if (!cachedData || now - lastGenerated > TTL) {
    cachedData = {
      time: new Date().toLocaleTimeString(),
      generatedAt: new Date().toISOString()
    }
    lastGenerated = now
  }

  return {
    ...cachedData,
    cacheUntil: new Date(lastGenerated + TTL).toISOString()
  }
})
