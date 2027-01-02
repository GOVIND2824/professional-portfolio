set -eu
case "$FILM" in
  cuesg)
    pip install -q 'streamlit>=1.54,<2' 'pandas>=2.2,<3' numpy openpyxl plotly scikit-learn reportlab xgboost python-dotenv
    (cd app && streamlit run app.py --server.port 4173 --server.headless true --server.address 127.0.0.1 --client.toolbarMode minimal --theme.base dark) >app.log 2>&1 &
    ;;
  matcher)
    pip install -q -r app/requirements.txt reportlab
    python studio/fixture.py >fixture.log 2>&1 &
    (cd app && GROQ_BASE_URL=http://127.0.0.1:9456 GROQ_API_KEY=offline-sample streamlit run app.py --server.port 4173 --server.headless true --server.address 127.0.0.1 --client.toolbarMode minimal --theme.base light) >app.log 2>&1 &
    ;;
  qualiflow)
    pip install -q -r app/backend/requirements.txt
    (cd app/backend && ENVIRONMENT=development python -m uvicorn app.main:app --port 8000 --host 127.0.0.1) >api.log 2>&1 &
    (cd app/frontend && npm ci --no-fund --no-audit)
    (cd app/frontend && VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1 npm run dev -- --host 127.0.0.1 --port 5173) >app.log 2>&1 &
    ;;
  questions)
    (cd app/client && npm ci --no-fund --no-audit && CI=false npm run build) >build.log 2>&1 || { tail -20 build.log; exit 1; }
    (cd app/client && python -m http.server 4173 --bind 127.0.0.1 --directory build) >app.log 2>&1 &
    ;;
  portfolio)
    (cd app && node scripts/build.cjs)
    (cd app && python -m http.server 4173 --bind 127.0.0.1 --directory public) >app.log 2>&1 &
    ;;
  santoryu)
    (cd app && npm ci --no-fund --no-audit && npm run build) >build.log 2>&1 || { tail -20 build.log; exit 1; }
    (cd app && node_modules/.bin/next start -H 127.0.0.1 -p 4173) >app.log 2>&1 &
    ;;
esac
port=4173
if [ "$FILM" = qualiflow ]; then port=5173; fi
curl --silent --show-error --fail --retry 15 --retry-connrefused --retry-delay 1 http://127.0.0.1:$port/ -o /dev/null || { tail -20 app.log; exit 1; }
