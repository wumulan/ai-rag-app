## Day 1 Progress
- 基础前后端通信完成
- 聊天气泡 UI 完成
- 当前为单轮对话（未接入 history）
## Tomorrow (Day 2)
- 前端增加 history
- 后端支持 history
- 实现多轮对话



## 技术栈
- Frontend: React + Vite + Axios
- Backend: FastAPI + Uvicorn + Requests
- Model API: OpenRouter (OpenAI-compatible)

## 本地启动

### Backend
```bash
cd backend
source .venv/bin/activate
uvicorn main:app --reload