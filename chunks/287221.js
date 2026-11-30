var a = s(927813);
s.d(
    t,
    {},
    {
        A: class {
            armed = !1;
            isAutoPlay = !1;
            lastTimeSec = 0;
            armCount = 0;
            arm(e, t) {
                ((this.armed = !0), (this.isAutoPlay = e), (this.lastTimeSec = t));
                let s = ++this.armCount;
                return () => {
                    s === this.armCount && this.disarm();
                };
            }
            disarm() {
                this.armed = !1;
            }
            seek(e) {
                this.lastTimeSec = e;
            }
            observe(e, t) {
                return this.armed
                    ? e <= this.lastTimeSec
                        ? ((this.lastTimeSec = e), null)
                        : ((this.armed = !1),
                          {
                              isAutoPlay: this.isAutoPlay,
                              positionMs: e * a.A.Millis.SECOND,
                              durationMs: Number.isFinite(t) ? t * a.A.Millis.SECOND : 0,
                          })
                    : null;
            }
        },
    },
);
