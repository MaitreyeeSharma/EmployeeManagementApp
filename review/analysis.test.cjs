const assert=require('node:assert/strict')
const analyze=require('./analysis.js')
const sample=[
  {
    "id": "A",
    "name": "Asha Shah",
    "team": "Operations",
    "manager": ""
  },
  {
    "id": "B",
    "name": "Leo Kim",
    "team": "Engineering",
    "manager": "A"
  },
  {
    "id": "C",
    "name": "Ada Park",
    "team": "Platform",
    "manager": "B"
  }
]
assert.ok(analyze(sample).flat().includes('Leo Kim → Asha Shah'))
assert.throws(()=>analyze([]))
assert.throws(()=>analyze([{}]))
assert.throws(()=>analyze(Array(501).fill(sample[0])))
assert.throws(()=>analyze([{...sample[0],manager:'C'},...sample.slice(1)]),/Circular/)
