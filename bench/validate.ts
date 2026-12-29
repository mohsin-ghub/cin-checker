import { cpus, platform, arch, release } from 'node:os'
import { validateBatch } from '../src/core/validate.ts'

const mixed = [
  'L17110MH1973PLC019786', 'aaa-1234', 'AAA1234', 'U12345OD2011PTC000001',
  'X12A45ZZ0000XYZ12B456', 'U12345DL2020OPC000001', 'AAA–1234', 'random text',
  'U99999PN2005NPL020885', 'U12345ZZ2020XYZ123456',
]

function measure(label: string, input: string, repetitions: number) {
  for (let i = 0; i < 5; i++) validateBatch(input)
  const samples = Array.from({ length: 15 }, () => {
    const start = performance.now()
    for (let i = 0; i < repetitions; i++) validateBatch(input)
    return (performance.now() - start) / repetitions
  })
  samples.sort((a, b) => a - b)
  console.log(label, samples[7]!.toFixed(4), 'ms per batch (median of 15 samples)')
}

console.log(process.version, platform(), release(), arch(), cpus()[0]?.model)
for (const count of [1, 10, 100, 1000, 10000]) {
  const input = Array.from({ length: count }, (_, i) => mixed[i % mixed.length]).join('\n')
  measure(String(count), input, Math.ceil(10000 / count))
}
measure('100k malformed', 'x'.repeat(100000), 20)

measure('10000 repeated', 'AAA-1234\n'.repeat(10000), 1)
measure('10000 distinct', Array.from({ length: 10000 }, (_, i) => 'AAA-' + String(i).padStart(4, '0')).join('\n'), 1)
