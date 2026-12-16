import os
import sys
import webview

def main():
    if getattr(sys, 'frozen', False):
        base_dir = sys._MEIPASS
    else:
        base_dir = os.path.dirname(os.path.abspath(__file__))

    html_path = os.path.join(base_dir, "WardZero_Final.html")
    webview.create_window(
        "WARD ZERO — Final Edition",
        url=f"file:///{html_path.replace(os.sep, '/')}",
        width=1600,
        height=900,
        fullscreen=True,
        background_color="#08090b"
    )
    webview.start()

if __name__ == "__main__":
    main()
