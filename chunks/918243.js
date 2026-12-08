let i =
    588245 != n.j
        ? [
              "marginTop",
              "marginRight",
              "marginBottom",
              "marginLeft",
              "gridColumnStart",
              "gridColumnEnd",
              "gridRowStart",
              "gridRowEnd",
              "justifySelf",
              "order",
              "verticalAlign",
          ]
        : null;
n.d(
    t,
    {},
    {
        Rz: function (e, t, n) {
            let i = Math.max(0, Math.min(t.right, n.right) - Math.max(t.left, n.left)),
                s = Math.max(0, Math.min(t.bottom, n.bottom) - Math.max(t.top, n.top)),
                l = Math.min(t.width, n.width) * Math.min(t.height, n.height);
            if (l <= 0) return !1;
            let r = (i * s) / l;
            return e ? r > 0 : r >= 0.5;
        },
        bf: function (e) {
            let t = e.getBoundingClientRect(),
                n = getComputedStyle(e);
            return {
                width: t.width,
                height: t.height,
                flex: n.flex,
                alignSelf: n.alignSelf,
                placement: Object.fromEntries(i.map((e) => [e, n[e]])),
            };
        },
        ce: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return null == e
                ? void 0
                : {
                      ...e.placement,
                      width: t ? `min(${e.width}px, 100%)` : e.width,
                      ...(!0 === e.keepAspectRatio
                          ? { height: "auto", aspectRatio: `${e.width} / ${e.height}` }
                          : { height: e.height }),
                      flex: e.flex,
                      alignSelf: e.alignSelf,
                  };
        },
    },
);
