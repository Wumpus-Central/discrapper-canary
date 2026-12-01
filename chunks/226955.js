e.exports = function (e, t, n, i) {
    var a = this;
    function o(t) {
        (a.fireCallback(n, t, e),
            "keyup" !== i && (a.ignoreNextKeyup = r(780594)(t)),
            setTimeout(function () {
                a.resetSequences();
            }, 10));
    }
    a.sequenceLevels[e] = 0;
    for (var s = 0; s < t.length; ++s) {
        var l =
            s + 1 === t.length
                ? o
                : (function (t) {
                      return function () {
                          ((a.nextExpectedAction = t), ++a.sequenceLevels[e], a.resetSequenceTimer());
                      };
                  })(i || a.getKeyInfo(t[s + 1]).action);
        a.bindSingle(t[s], l, i, e, s);
    }
};
