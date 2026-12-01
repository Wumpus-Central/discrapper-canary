var n = r(225063),
    i = r(993001);
((e.exports = function e(t, r) {
    var a;
    (this.next ||
        (i(e.prototype),
        i(e.prototype, ("function" == typeof Symbol && Symbol.asyncIterator) || "@asyncIterator", function () {
            return this;
        })),
        i(
            this,
            "_invoke",
            function (e, i, o) {
                function s() {
                    return new r(function (i, a) {
                        !(function e(i, a, o, s) {
                            try {
                                var l = t[i](a),
                                    u = l.value;
                                return u instanceof n
                                    ? r.resolve(u.v).then(
                                          function (t) {
                                              e("next", t, o, s);
                                          },
                                          function (t) {
                                              e("throw", t, o, s);
                                          },
                                      )
                                    : r.resolve(u).then(
                                          function (e) {
                                              ((l.value = e), o(l));
                                          },
                                          function (t) {
                                              return e("throw", t, o, s);
                                          },
                                      );
                            } catch (e) {
                                s(e);
                            }
                        })(e, o, i, a);
                    });
                }
                return (a = a ? a.then(s, s) : s());
            },
            !0,
        ));
}),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports));
