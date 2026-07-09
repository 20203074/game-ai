# 1. Python 3.10 슬림 버전 베이스 이미지 사용 (경량화 리눅스)
FROM python:3.10-slim

# 2. 컨테이너 내부에서 작업할 기본 디렉토리 설정
WORKDIR /app

# 3. 데이터베이스(PostgreSQL) 연결 및 빌드에 필요한 리눅스 필수 패키지 설치
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# 4. requirements.txt 파일을 컨테이너 안으로 복사하고 라이브러리 설치
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 5. 내 컴퓨터의 app 폴더 안의 소스 코드를 컨테이너 안의 /app으로 복사
COPY ./app /app

# 6. FastAPI 서버 실행 (8000번 포트 개방, 코드 변경 시 자동 재시작 --reload)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]