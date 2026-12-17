var e = u(855986),
    r = u(290595),
    i = u(171316),
    o = u(419954),
    c = u(153488),
    f = u(975571),
    l = u(780964),
    A = u(972737),
    s = u(652215),
    T = u(146587);
let a = (0, o.zD)(l.WebUserSettings.DATA_USAGE_PERSONALIZATION_SETTING, {
    useTitle: () => T.intl.string(T.t.MNKzyg),
    useSubtitle: () =>
        T.intl.format(T.t["2SiYln"], { helpdeskArticle: f.A.getArticleURL(s.MVz.DATA_USED_FOR_RECOMMENDED) }),
    useValue: function () {
        return (0, e.bG)([c.A], () => c.A.hasConsented(s.YAq.PERSONALIZATION));
    },
    setValue: function (t) {
        t
            ? (0, r.U)([s.YAq.PERSONALIZATION], []).catch(A.i)
            : (0, A.O)({
                  header: T.intl.string(T.t["9SNpzv"]),
                  confirmText: T.intl.string(T.t["9g5UGw"]),
                  cancelText: T.intl.string(T.t["+ZLPw9"]),
                  onConfirm: () => {
                      (0, r.U)([], [s.YAq.PERSONALIZATION]).catch(A.i);
                  },
                  body: T.intl.string(T.t.gJvDDh),
              });
    },
    useDisabled: i.uM,
});
u.d(n, {}, { _: a });
