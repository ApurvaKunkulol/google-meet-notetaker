/*
    SIMPLE GOOGLE MEET NOTES
    ROLLBACK VERSION
*/

let capturedLines = new Set();

/* ----------------------------- */
/* CREATE PANEL                  */
/* ----------------------------- */

function createPanel() {

    if (
        document.getElementById(
            "meet-notes-panel"
        )
    ) {
        return;
    }

    const panel =
        document.createElement("div");

    panel.id =
        "meet-notes-panel";

    panel.style.position =
        "fixed";

    panel.style.top =
        "80px";

    panel.style.right =
        "20px";

    panel.style.width =
        "300px";

    panel.style.height =
        "400px";

    panel.style.background =
        "white";

    panel.style.zIndex =
        "999999";

    panel.style.border =
        "1px solid #ccc";

    panel.style.borderRadius =
        "10px";

    panel.style.boxShadow =
        "0 4px 10px rgba(0,0,0,0.2)";

    panel.style.display =
        "flex";

    panel.style.flexDirection =
        "column";

    panel.style.fontFamily =
        "Arial";

    panel.innerHTML = `
        <div style="
            background:#1a73e8;
            color:white;
            padding:10px;
            font-weight:bold;
        ">
            📝 Meeting Notes
        </div>

        <div id="meet-notes-content"
            style="
                flex:1;
                overflow:auto;
                padding:10px;
                color:black;
                font-size:13px;
                user-select:text;
                white-space:pre-wrap;
            ">
        </div>

        <div style="
            display:flex;
            border-top:1px solid #ddd;
        ">

            <button id="copy-notes"
                style="
                    flex:1;
                    padding:10px;
                    border:none;
                    cursor:pointer;
                ">
                Copy
            </button>

            <button id="download-notes"
                style="
                    flex:1;
                    padding:10px;
                    border:none;
                    cursor:pointer;
                ">
                Download
            </button>

            <button id="clear-notes"
                style="
                    flex:1;
                    padding:10px;
                    border:none;
                    cursor:pointer;
                ">
                Clear
            </button>

        </div>
    `;

    document.body.appendChild(panel);

    document
        .getElementById(
            "clear-notes"
        )
        .addEventListener(
            "click",
            () => {

                capturedLines.clear();

                document.getElementById(
                    "meet-notes-content"
                ).innerHTML = "";
            }
        );

    /*
        COPY NOTES
    */

    document
        .getElementById(
            "copy-notes"
        )
        .addEventListener(
            "click",
            async () => {

                const notes =
                    document.getElementById(
                        "meet-notes-content"
                    ).innerText;

                await navigator.clipboard.writeText(
                    notes
                );

                alert(
                    "Notes copied to clipboard!"
                );
            }
        );

    /*
        DOWNLOAD NOTES
    */

    document
        .getElementById(
            "download-notes"
        )
        .addEventListener(
            "click",
            () => {

                const notes =
                    document.getElementById(
                        "meet-notes-content"
                    ).innerText;

                const blob =
                    new Blob(
                        [notes],
                        {
                            type: "text/plain"
                        }
                    );

                const url =
                    URL.createObjectURL(
                        blob
                    );

                const a =
                    document.createElement("a");

                a.href = url;

                a.download =
                    `meeting-notes-${Date.now()}.txt`;

                a.click();

                URL.revokeObjectURL(
                    url
                );
            }
        );
}

/* ----------------------------- */
/* ADD NOTE                      */
/* ----------------------------- */

function addNote(text) {

    const container =
        document.getElementById(
            "meet-notes-content"
        );

    if (!container) {
        return;
    }

    const div =
        document.createElement("div");

    div.style.marginBottom =
        "8px";

    const time =
        new Date()
            .toLocaleTimeString();

    div.textContent =
        `[${time}] ${text}`;

    container.appendChild(div);

    container.scrollTop =
        container.scrollHeight;

    console.log(
        "Captured:",
        text
    );
}

/* ----------------------------- */
/* SCAN CAPTIONS                 */
/* ----------------------------- */

function scanCaptions() {

    const elements =
        document.querySelectorAll(
            "div, span"
        );

    elements.forEach((el) => {

        /*
            Ignore extension panel
        */

        if (
            el.closest(
                "#meet-notes-panel"
            )
        ) {
            return;
        }

        /*
            Ignore toolbar/menu areas
        */

        if (
            el.closest('[role="toolbar"]') ||
            el.closest('[role="menu"]') ||
            el.closest('[role="button"]')
        ) {
            return;
        }

        /*
            Ignore Material Icons
        */

        if (
            el.className &&
            typeof el.className === "string" &&
            (
                el.className.includes(
                    "material"
                ) ||
                el.className.includes(
                    "google-symbols"
                )
            )
        ) {
            return;
        }

        /*
            Ignore hidden elements
        */

        const style =
            window.getComputedStyle(el);

        if (
            style.display === "none" ||
            style.visibility === "hidden"
        ) {
            return;
        }

        /*
            Get visible text
        */

        const text =
            el.innerText?.trim();

        if (!text) {
            return;
        }

        /*
            Ignore tiny labels
        */

        if (text.length < 10) {
            return;
        }

        /*
            Ignore giant UI blobs
        */

        if (text.length > 250) {
            return;
        }

        /*
            Lowercase version
        */

        const lower =
            text.toLowerCase();

        /*
            Massive UI noise filter
        */

        const blocked = [

            /* material icons */

            "videocam_off",
            "more_vert",
            "computer_arrow_up",
            "closed_caption",
            "visual_effects",
            "frame_person",
            "format_size",
            "settings",
            "language",
            "circle",

            /* meeting ui */

            "share screen",
            "send a reaction",
            "open caption settings",
            "backgrounds and effects",
            "more options",

            /* controls */

            "microphone",
            "camera",
            "raise hand",
            "leave call",
            "present now",

            /* onboarding */

            "new meeting",
            "allow notifications",
            "learn more",

            /* generic */

            "copy",
            "clear",
            "people",
            "chat",

            /* join codes */

            "opy-",

            /* accessibility */

            "button",
            "dialog",
            "font colour",
            "font color",
            "caption settings",
            "english",
        ];

        /*
            Ignore emails
        */

        if (
            text.includes("@")
        ) {
            return;
        }

        /*
            Ignore blocked phrases
        */

        if (
            blocked.some(word =>
                lower.includes(word)
            )
        ) {
            return;
        }

        /*
            Ignore ALL CAPS icon junk
        */

        if (
            text === text.toUpperCase() &&
            text.length < 30
        ) {
            return;
        }

        /*
            Ignore duplicate captures
        */

        if (
            capturedLines.has(text)
        ) {
            return;
        }

        /*
            Captions appear near bottom
        */

        const rect =
            el.getBoundingClientRect();

        const nearBottom =
            rect.top >
            window.innerHeight * 0.45;

        if (!nearBottom) {
            return;
        }

        /*
            Store caption
        */

        capturedLines.add(text);

        addNote(text);
    });
}

/* ----------------------------- */
/* START                         */
/* ----------------------------- */

function init() {

    createPanel();

    console.log(
        "Waiting to enter meeting..."
    );

    /*
        Wait until user actually
        joins the meeting.
    */

    const waitForMeeting =
        setInterval(() => {

            /*
                In active meetings,
                Meet usually shows:
                aria-live regions
                OR caption containers.
            */

            const inMeeting =
                document.querySelector(
                    '[aria-live="polite"]'
                );

            if (!inMeeting) {
                return;
            }

            clearInterval(
                waitForMeeting
            );

            console.log(
                "Meeting detected."
            );

            /*
                Start scanning ONLY now
            */

            setInterval(
                scanCaptions,
                2000
            );

            console.log(
                "Caption scanning started."
            );

        }, 3000);
}

window.addEventListener(
    "load",
    () => {

        setTimeout(
            init,
            3000
        );
    }
);