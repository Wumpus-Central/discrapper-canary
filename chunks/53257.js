var i = n(350835);
n.d(
    t,
    {},
    {
        A: function (e) {
            return (
                (e.type === i.$.LISTENING || e.type === i.$.WATCHING) &&
                e.timestamps?.start != null &&
                null != e.timestamps.end
            );
        },
    },
);
