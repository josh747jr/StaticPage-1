import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Chat widget initialization script - exact copy from provided file
    const chatScript = `
      var i={t:function(t){var e="https://attachuk.imi.chat/widget/js/imichatinit.js";try{var o=new XMLHttpRequest;o.onreadystatechange=function(){if(this.readyState==4){var t=document.getElementById("divicw");if(this.status==0){i.o(t);return}var e=document.createElement("script");e.innerHTML=this.responseText;t.parentNode.insertBefore(e,t.nextSibling)}};o.open("GET",e,true);o.send()}catch(s){console.error(s)}},o:function(t){t.insertAdjacentHTML("afterend",'<iframe id="tls_al_frm" frameborder="0" style="overflow: hidden;height: 208px;width: 394px;position: fixed;display: block;right: 48px;bottom: 12px;z-index: 99999; display:none;"></iframe>');var e=document.getElementById("tls_al_frm");var o=e.contentWindow||(e.contentDocument.document||e.contentDocument);o.document.open();o.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Untitled Document</title><style>body{font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;color: #99a0b0;font-size: 14px;}.popover__content{background-color: #fbfbfe; padding: 1.5rem; border-radius: 5px; width: 300px; box-shadow: 0 2px 5px 0 rgba(0, 0, 0, 0.26);position: relative;}.popover__message{font-weight: 600;color:#56627c;font-size: 16px;}.pull-left{float:left;}.clearfix{clear: both;}.hdr-txt{width: 218px; margin-top: 3px;}.para-txt a{text-decoration: none;color: #005cde;}.close-btn{position: absolute;right:15px;top:15px;}.close-btn a{text-decoration: none;font-weight: 400; color: #56627c; font-size: 16px;}</style></head><body><div class="popover__content"><div class="close-btn"><a href="#" onclick="closeTLSAlert();">X</a></div><div class="popover__message"><div class="pull-left hdr-txt">This browser version is not supported on LiveChat.</div></div><div class="clearfix"></div><p class="para-txt">Please update your browser to the latest version and re-open the website to access the widget. </p></div><script>function closeTLSAlert(){window.parent.postMessage({key: "close_tls_alert",value: "close_tls_alert",action: "close_tls_alert"}, "*");}<\/script></body></html>');o.document.close();e.style.display="block";window.addEventListener("message",function(t){if(t.data.action=="close_tls_alert"){i.s()}})},s:function(){var t=document.getElementById("tls_al_frm");t.remove()}};i.t(function(t){});
    `;
    
    // Execute the chat script
    const scriptElement = document.createElement('script');
    scriptElement.innerHTML = chatScript;
    document.body.appendChild(scriptElement);

    return () => {
      // Cleanup script element on unmount
      document.body.removeChild(scriptElement);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      {/* Chat Widget Container */}
      <div id="divicw" data-bind="8AEA56FB-DA17-45B3-A85A-25509D95C276" data-org=""></div>
      
      {/* Page Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center text-center space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-foreground" data-testid="text-page-title">
              Chat Widget Demo
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl" data-testid="text-page-description">
              This is a simple static webpage demonstrating the integration of a chat widget. 
              The chat functionality will be available in the bottom right corner.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Welcome Section */}
          <section className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-foreground" data-testid="text-welcome-title">
              Welcome to Our Support Center
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-welcome-description">
              We're here to help you with any questions or concerns you may have. 
              Our chat widget is integrated and ready to assist you.
            </p>
          </section>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-card border border-border rounded-lg p-6 text-center" data-testid="card-feature-instant">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2" data-testid="text-feature-instant-title">
                Instant Support
              </h3>
              <p className="text-muted-foreground text-sm" data-testid="text-feature-instant-description">
                Get immediate assistance through our integrated chat widget
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-6 text-center" data-testid="card-feature-availability">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2" data-testid="text-feature-availability-title">
                24/7 Availability
              </h3>
              <p className="text-muted-foreground text-sm" data-testid="text-feature-availability-description">
                Round-the-clock support whenever you need assistance
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-6 text-center" data-testid="card-feature-expert">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2" data-testid="text-feature-expert-title">
                Expert Help
              </h3>
              <p className="text-muted-foreground text-sm" data-testid="text-feature-expert-description">
                Connect with knowledgeable support representatives
              </p>
            </div>
          </div>

          {/* Instructions Section */}
          <section className="bg-muted/50 rounded-lg p-8 mt-12" data-testid="section-instructions">
            <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="text-instructions-title">
              How to Use the Chat Widget
            </h3>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-start space-x-3" data-testid="instruction-step-1">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-primary text-primary-foreground rounded-full text-sm font-medium flex-shrink-0 mt-0.5">
                  1
                </span>
                <p>Look for the chat widget in the bottom right corner of your screen</p>
              </div>
              <div className="flex items-start space-x-3" data-testid="instruction-step-2">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-primary text-primary-foreground rounded-full text-sm font-medium flex-shrink-0 mt-0.5">
                  2
                </span>
                <p>Click on the chat icon to open the conversation window</p>
              </div>
              <div className="flex items-start space-x-3" data-testid="instruction-step-3">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-primary text-primary-foreground rounded-full text-sm font-medium flex-shrink-0 mt-0.5">
                  3
                </span>
                <p>Type your message and press Enter to start chatting with our support team</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p data-testid="text-copyright">&copy; 2024 Chat Widget Demo. All rights reserved.</p>
            <p className="mt-2 text-sm" data-testid="text-powered-by">Powered by IMI Chat Widget Integration</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
