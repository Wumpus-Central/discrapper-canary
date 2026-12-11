n.d(
    t,
    {},
    {
        O: function (e) {
            let { transferSize: t, responseStart: n, deliveryType: i } = e;
            return "cache" === i || (0 === t && n > 0);
        },
    },
);
