e.exports = function (e, t, r, n, i) {
    this.directMap[e + ":" + r] = t;
    var a,
        o = (e = e.replace(/\s+/g, " ")).split(" ");
    o.length > 1
        ? this.bindSequence(e, o, t, r)
        : ((a = this.getKeyInfo(e, r)),
          (this.callbacks[a.key] = this.callbacks[a.key] || []),
          this.getMatches(a.key, a.modifiers, { type: a.action }, n, e, i),
          this.callbacks[a.key][n ? "unshift" : "push"]({
              callback: t,
              modifiers: a.modifiers,
              action: a.action,
              seq: n,
              level: i,
              combo: e,
          }));
};
