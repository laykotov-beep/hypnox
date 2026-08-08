"use client";

import Script from "next/script";

export default function Analytics() {
    return (
        <>
            {/* ─── Яндекс.Метрика ─────────────────────────── */}
            <Script id="yandex-metrika" strategy="afterInteractive">
                {`
(function(m,e,t,r,i,k,a){
    m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for (var j = 0; j < document.scripts.length; j++) {
        if (document.scripts[j].src === r) { return; }
    }
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,
    a.parentNode.insertBefore(k,a)
})(window, document,'script','https://mc.yandex.ru/metrika/tag.js', 'ym');

ym(110862934, 'init', {
    id: 110862934,
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
    ecommerce: "dataLayer"
});
                `}
            </Script>
            <noscript>
                <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="https://mc.yandex.ru/watch/110862934"
                        style={{ position: "absolute", left: "-9999px" }}
                        alt=""
                    />
                </div>
            </noscript>

            {/* ─── Top.Mail.Ru пиксель ────────────────────── */}
            <Script id="top-mail-ru" strategy="afterInteractive">
                {`
var _tmr = window._tmr || (window._tmr = []);
_tmr.push({id: "3780936", type: "pageView", start: (new Date()).getTime()});
(function (d, w, id) {
    if (d.getElementById(id)) return;
    var ts = d.createElement("script");
    ts.type = "text/javascript"; ts.async = true; ts.id = id;
    ts.src = "https://top-fwz1.mail.ru/js/code.js";
    var f = function () {
        var s = d.getElementsByTagName("script")[0];
        s.parentNode.insertBefore(ts, s);
    };
    if (w.opera == "[object Opera]") {
        d.addEventListener("DOMContentLoaded", f, false);
    } else { f(); }
})(document, window, "tmr-code");
                `}
            </Script>
            <noscript>
                <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="https://top-fwz1.mail.ru/counter?id=3780936;js=na"
                        style={{ position: "absolute", left: "-9999px" }}
                        alt="Top.Mail.Ru"
                    />
                </div>
            </noscript>
        </>
    );
}
