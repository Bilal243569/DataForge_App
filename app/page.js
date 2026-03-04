import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* ==================== HERO ==================== */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-text">
              <div className="hero-badge">
                <span className="dot"></span>
                AI-Powered Data Analysis
              </div>

              <h1>
                Analyze Data <span className="text-gradient">Smarter.</span><br />
                Get Insights Faster.<br />
                One Platform For Everything.
              </h1>

              <p className="hero-description">
                Upload your spreadsheets and let AI transform raw data into executive
                insights, professional charts, and automated email reports — all in minutes.
              </p>

              <div className="hero-cta">
                <input
                  type="text"
                  placeholder="Upload CSV, Excel files..."
                  className="hero-input"
                  readOnly
                />
                <Link href="/login" className="btn btn-primary">
                  Get Started →
                </Link>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-mockup">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <span></span><span></span><span></span>
                  </div>
                  <div className="mockup-title">DataForge Dashboard</div>
                </div>
                <div className="mockup-body">
                  <div className="mockup-stat-row">
                    <div className="mockup-stat">
                      <div className="mockup-stat-val">1,247</div>
                      <div className="mockup-stat-lbl">Rows Analyzed</div>
                    </div>
                    <div className="mockup-stat">
                      <div className="mockup-stat-val">3</div>
                      <div className="mockup-stat-lbl">Charts</div>
                    </div>
                    <div className="mockup-stat">
                      <div className="mockup-stat-val">98%</div>
                      <div className="mockup-stat-lbl">Accuracy</div>
                    </div>
                  </div>
                  <div className="mockup-chart">
                    <div className="chart-bar" style={{ height: '40%' }}></div>
                    <div className="chart-bar" style={{ height: '65%' }}></div>
                    <div className="chart-bar" style={{ height: '50%' }}></div>
                    <div className="chart-bar" style={{ height: '80%' }}></div>
                    <div className="chart-bar" style={{ height: '70%' }}></div>
                    <div className="chart-bar" style={{ height: '90%' }}></div>
                    <div className="chart-bar active" style={{ height: '100%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <h3>5K+</h3>
              <p>Files Analyzed</p>
            </div>
            <div className="hero-stat">
              <h3>99%</h3>
              <p>Insight Accuracy</p>
            </div>
            <div className="hero-stat">
              <h3>3</h3>
              <p>Charts Per Report</p>
            </div>
            <div className="hero-stat">
              <h3>2 min</h3>
              <p>Avg Analysis Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CAPABILITIES ==================== */}
      <section className="section" id="capabilities">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-label">✦ Capabilities</span>
            <h2 className="section-title">
              Built for <span className="text-gradient">Powerful Analysis</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Every feature is engineered to turn raw data into actionable business intelligence
            </p>
          </div>

          <div className="properties-grid">
            <div className="property-card glass-card">
              <div className="property-visual">
                <div className="property-graphic graphic-speed">
                  <div className="speed-ring"></div>
                  <div className="speed-needle"></div>
                  <span>⚡</span>
                </div>
              </div>
              <h3>Instant Extraction</h3>
              <p>Upload CSV or Excel files and extract structured data automatically in seconds.</p>
              <div className="property-tag">Auto-Extract</div>
            </div>

            <div className="property-card glass-card">
              <div className="property-visual">
                <div className="property-graphic graphic-ai">
                  <div className="ai-orbit"></div>
                  <div className="ai-orbit orbit2"></div>
                  <span>🧠</span>
                </div>
              </div>
              <h3>Gemini AI Powered</h3>
              <p>Leverages Google Gemini 2.5 Flash for executive-quality data insights and analysis.</p>
              <div className="property-tag">Latest AI</div>
            </div>

            <div className="property-card glass-card">
              <div className="property-visual">
                <div className="property-graphic graphic-seo">
                  <div className="seo-bar" style={{ height: '60%' }}></div>
                  <div className="seo-bar" style={{ height: '80%' }}></div>
                  <div className="seo-bar glow" style={{ height: '98%' }}></div>
                  <span>📊</span>
                </div>
              </div>
              <h3>Auto Chart Generation</h3>
              <p>AI creates 3 professional charts from your data using OpenAI image generation.</p>
              <div className="property-tag">3 Charts</div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SERVICES ==================== */}
      <section className="section" id="services">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-label">✦ Services</span>
            <h2 className="section-title">
              Everything You Need for<br />
              <span className="text-gradient">Data Intelligence</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Our AI pipeline handles file extraction, analysis, visualization, and reporting
            </p>
          </div>

          <div className="features-grid">
            <div className="glass-card feature-card">
              <div className="feature-icon">📁</div>
              <h3>File Upload Analysis</h3>
              <p>
                Upload CSV or Excel files via webhook. Our pipeline extracts and aggregates
                your data automatically for instant AI processing.
              </p>
            </div>

            <div className="glass-card feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Executive Summaries</h3>
              <p>
                Gemini AI produces clear, impactful 2-3 paragraph summaries identifying
                key patterns, anomalies, and strategic implications.
              </p>
            </div>

            <div className="glass-card feature-card">
              <div className="feature-icon">📊</div>
              <h3>Auto-Generated Charts</h3>
              <p>
                AI generates 3 unique chart prompts from your data, then creates professional
                presentation-ready graph images with OpenAI.
              </p>
            </div>

            <div className="glass-card feature-card">
              <div className="feature-icon">☁️</div>
              <h3>Google Drive Storage</h3>
              <p>
                Charts are automatically uploaded to Google Drive and shared with public
                links — ready for presentations and reports.
              </p>
            </div>

            <div className="glass-card feature-card">
              <div className="feature-icon">📧</div>
              <h3>Email Reports</h3>
              <p>
                Receive a professionally formatted email with your executive analysis
                and links to all 3 generated chart images.
              </p>
            </div>

            <div className="glass-card feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Full Automation</h3>
              <p>
                One upload triggers the entire pipeline — extraction, analysis, chart
                generation, cloud storage, and email delivery. Zero manual steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      <section className="section" id="how-it-works">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-label">✦ How It Works</span>
            <h2 className="section-title">
              Three Steps to <span className="text-gradient">Data Intelligence</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              From raw spreadsheet to executive report in minutes — not hours.
            </p>
          </div>

          <div className="steps-grid">
            <div className="glass-card step-card">
              <div className="step-number">1</div>
              <h3>Upload Your Data</h3>
              <p>
                Upload a CSV or Excel file through our dashboard. The system instantly
                extracts and aggregates your data for processing.
              </p>
            </div>

            <div className="glass-card step-card">
              <div className="step-number">2</div>
              <h3>AI Analyzes & Creates Charts</h3>
              <p>
                Gemini AI generates executive insights while OpenAI creates 3 professional
                charts — all optimized for business presentations.
              </p>
            </div>

            <div className="glass-card step-card">
              <div className="step-number">3</div>
              <h3>Get Your Report</h3>
              <p>
                Charts are saved to Google Drive and a complete report with insights and
                chart links is delivered straight to your inbox.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>
              Ready to <span className="text-gradient">Transform</span> Your Data?
            </h2>
            <p>
              Start analyzing your spreadsheets with AI today. Upload, analyze, and report — all automated.
            </p>
            <Link href="/login" className="btn btn-primary" style={{ fontSize: '17px', padding: '16px 36px' }}>
              Start Analyzing for Free →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
