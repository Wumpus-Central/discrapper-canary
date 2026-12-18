var i = n(10088),
    a = n(652215);
n.d(
    t,
    {},
    {
        z: function (e, t) {
            i.A.getState(e) !== a.fAW.OPENING
                ? t(i.A.getState(e))
                : i.A.addChangeListener(function n() {
                      let o = i.A.getState(e);
                      o !== a.fAW.OPENING && (i.A.removeChangeListener(n), t(o));
                  });
        },
    },
);
