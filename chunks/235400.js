s.d(e, { sc: () => l });
var i = s(190447),
    r = s(225517);
let n = (t, e, s) => (t & e) ^ (~t & s),
    h = (t, e, s) => (t & e) ^ (t & s) ^ (e & s);
class f extends r.Vw {
    constructor(t, e, s, i) {
        (super(),
            (this.blockLen = t),
            (this.outputLen = e),
            (this.padOffset = s),
            (this.isLE = i),
            (this.finished = !1),
            (this.length = 0),
            (this.pos = 0),
            (this.destroyed = !1),
            (this.buffer = new Uint8Array(t)),
            (this.view = (0, r.O8)(this.buffer)));
    }
    update(t) {
        (0, i.t2)(this);
        let { view: e, buffer: s, blockLen: n } = this,
            h = (t = (0, r.ZJ)(t)).length;
        for (let i = 0; i < h;) {
            let f = Math.min(n - this.pos, h - i);
            if (f === n) {
                let e = (0, r.O8)(t);
                for (; n <= h - i; i += n) this.process(e, i);
                continue;
            }
            (s.set(t.subarray(i, i + f), this.pos),
                (this.pos += f),
                (i += f),
                this.pos === n && (this.process(e, 0), (this.pos = 0)));
        }
        return ((this.length += t.length), this.roundClean(), this);
    }
    digestInto(t) {
        ((0, i.t2)(this), (0, i.CG)(t, this), (this.finished = !0));
        let { buffer: e, view: s, blockLen: n, isLE: h } = this,
            { pos: f } = this;
        ((e[f++] = 128), this.buffer.subarray(f).fill(0), this.padOffset > n - f && (this.process(s, 0), (f = 0)));
        for (let t = f; t < n; t++) e[t] = 0;
        (!(function (t, e, s, i) {
            if ("function" == typeof t.setBigUint64) return t.setBigUint64(e, s, i);
            let r = BigInt(32),
                n = BigInt(0xffffffff),
                h = Number((s >> r) & n),
                f = Number(s & n),
                o = 4 * !!i,
                c = 4 * !i;
            (t.setUint32(e + o, h, i), t.setUint32(e + c, f, i));
        })(s, n - 8, BigInt(8 * this.length), h),
            this.process(s, 0));
        let o = (0, r.O8)(t),
            c = this.outputLen;
        if (c % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
        let a = c / 4,
            x = this.get();
        if (a > x.length) throw Error("_sha2: outputLen bigger than state");
        for (let t = 0; t < a; t++) o.setUint32(4 * t, x[t], h);
    }
    digest() {
        let { buffer: t, outputLen: e } = this;
        this.digestInto(t);
        let s = t.slice(0, e);
        return (this.destroy(), s);
    }
    _cloneInto(t) {
        (t || (t = new this.constructor()), t.set(...this.get()));
        let { blockLen: e, buffer: s, length: i, finished: r, destroyed: n, pos: h } = this;
        return ((t.length = i), (t.pos = h), (t.finished = r), (t.destroyed = n), i % e && t.buffer.set(s), t);
    }
}
let o = new Uint32Array([
        0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98,
        0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
        0xfc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8,
        0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x6ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
        0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819,
        0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
        0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7,
        0xc67178f2,
    ]),
    c = new Uint32Array([
        0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ]),
    a = new Uint32Array(64);
class x extends f {
    constructor() {
        (super(64, 32, 8, !1),
            (this.A = 0 | c[0]),
            (this.B = 0 | c[1]),
            (this.C = 0 | c[2]),
            (this.D = 0 | c[3]),
            (this.E = 0 | c[4]),
            (this.F = 0 | c[5]),
            (this.G = 0 | c[6]),
            (this.H = 0 | c[7]));
    }
    get() {
        let { A: t, B: e, C: s, D: i, E: r, F: n, G: h, H: f } = this;
        return [t, e, s, i, r, n, h, f];
    }
    set(t, e, s, i, r, n, h, f) {
        ((this.A = 0 | t),
            (this.B = 0 | e),
            (this.C = 0 | s),
            (this.D = 0 | i),
            (this.E = 0 | r),
            (this.F = 0 | n),
            (this.G = 0 | h),
            (this.H = 0 | f));
    }
    process(t, e) {
        for (let s = 0; s < 16; s++, e += 4) a[s] = t.getUint32(e, !1);
        for (let t = 16; t < 64; t++) {
            let e = a[t - 15],
                s = a[t - 2],
                i = (0, r.Ow)(e, 7) ^ (0, r.Ow)(e, 18) ^ (e >>> 3),
                n = (0, r.Ow)(s, 17) ^ (0, r.Ow)(s, 19) ^ (s >>> 10);
            a[t] = (n + a[t - 7] + i + a[t - 16]) | 0;
        }
        let { A: s, B: i, C: f, D: c, E: x, F: l, G: d, H: u } = this;
        for (let t = 0; t < 64; t++) {
            let e = (u + ((0, r.Ow)(x, 6) ^ (0, r.Ow)(x, 11) ^ (0, r.Ow)(x, 25)) + n(x, l, d) + o[t] + a[t]) | 0,
                b = (((0, r.Ow)(s, 2) ^ (0, r.Ow)(s, 13) ^ (0, r.Ow)(s, 22)) + h(s, i, f)) | 0;
            ((u = d), (d = l), (l = x), (x = (c + e) | 0), (c = f), (f = i), (i = s), (s = (e + b) | 0));
        }
        ((s = (s + this.A) | 0),
            (i = (i + this.B) | 0),
            (f = (f + this.C) | 0),
            (c = (c + this.D) | 0),
            (x = (x + this.E) | 0),
            (l = (l + this.F) | 0),
            (d = (d + this.G) | 0),
            (u = (u + this.H) | 0),
            this.set(s, i, f, c, x, l, d, u));
    }
    roundClean() {
        a.fill(0);
    }
    destroy() {
        (this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0));
    }
}
let l = (0, r.ld)(() => new x());
