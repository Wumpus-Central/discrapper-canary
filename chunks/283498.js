var l = n(942875),
    i = n(807348);
n.d(
    t,
    {},
    {
        A: function (e) {
            return e.some((e) => {
                let { items: t } = e;
                return t.some((e) => e.type === i.uq.SOUND && (0, l.LS)(e.sound));
            });
        },
    },
);
