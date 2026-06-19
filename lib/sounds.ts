let ctx: AudioContext | null = null
let hvacNode: OscillatorNode | null = null
let hvacGain: GainNode | null = null
let noiseSource: AudioBufferSourceNode | null = null
let noiseGain: GainNode | null = null
let dingInterval: ReturnType<typeof setInterval> | null = null

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext()
  return ctx
}

function createNoise(audioCtx: AudioContext): AudioBufferSourceNode {
  const bufferSize = audioCtx.sampleRate * 3
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.3
  }
  const source = audioCtx.createBufferSource()
  source.buffer = buffer
  source.loop = true
  return source
}

function playDing(audioCtx: AudioContext, masterGain: GainNode) {
  const freqs = [880, 1108]
  freqs.forEach((freq, i) => {
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.connect(gain)
    gain.connect(masterGain)
    osc.frequency.value = freq
    osc.type = 'sine'
    const t = audioCtx.currentTime + i * 0.15
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(0.06, t + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2)
    osc.start(t)
    osc.stop(t + 1.3)
  })
}

export function startAmbient() {
  const audioCtx = getCtx()
  if (audioCtx.state === 'suspended') audioCtx.resume()

  const master = audioCtx.createGain()
  master.gain.value = 1
  master.connect(audioCtx.destination)

  // HVAC hum
  hvacNode = audioCtx.createOscillator()
  hvacGain = audioCtx.createGain()
  hvacNode.frequency.value = 60
  hvacNode.type = 'sine'
  hvacGain.gain.value = 0.018
  hvacNode.connect(hvacGain)
  hvacGain.connect(master)
  hvacNode.start()

  // Crowd murmur (band-pass filtered noise)
  noiseSource = createNoise(audioCtx)
  const filter = audioCtx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = 400
  filter.Q.value = 0.5
  noiseGain = audioCtx.createGain()
  noiseGain.gain.value = 0.015
  noiseSource.connect(filter)
  filter.connect(noiseGain)
  noiseGain.connect(master)
  noiseSource.start()

  // Periodic gate dings
  dingInterval = setInterval(() => {
    playDing(audioCtx, master)
  }, 18000 + Math.random() * 14000)

  // First ding after a short delay
  setTimeout(() => playDing(audioCtx, master), 4000)
}

export function stopAmbient() {
  try {
    hvacNode?.stop()
    noiseSource?.stop()
    if (dingInterval) clearInterval(dingInterval)
  } catch {}
  hvacNode = null
  hvacGain = null
  noiseSource = null
  noiseGain = null
  dingInterval = null
}
