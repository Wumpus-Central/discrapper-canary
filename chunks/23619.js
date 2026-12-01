var n = r(811390),
    i = r(582128);
let a = 0,
    o = new Map();
r.d(
    t,
    {},
    {
        I: function (e) {
            let [t, r] = (0, i.useState)();
            return (
                (0, n.N)(() => {
                    if (!e) return;
                    let t = o.get(e);
                    if (t) r(t.element.id);
                    else {
                        let n = `react-aria-description-${a++}`;
                        r(n);
                        let i = document.createElement("div");
                        ((i.id = n),
                            (i.style.display = "none"),
                            (i.textContent = e),
                            document.body.appendChild(i),
                            (t = { refCount: 0, element: i }),
                            o.set(e, t));
                    }
                    return (
                        t.refCount++,
                        () => {
                            t && 0 == --t.refCount && (t.element.remove(), o.delete(e));
                        }
                    );
                }, [e]),
                { "aria-describedby": e ? t : void 0 }
            );
        },
    },
);
