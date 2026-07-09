from passlib.context import CryptContext
import jwt
from datetime import datetime, timedelta
from fastapi.security import OAuth2PasswordBearer
from pydantic import BaseModel

class Token(BaseModel):
    access_token: str

token_url = "token"
oauth2_scheme = OAuth2PasswordBearer(tokenUrl=token_url)
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

SECRET_KEY = 'your_secret_key_change_this_later' # 비밀키
ALGORITHM = 'HS256'

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({'exp': expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def decode_access_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get('sub')
        if username is None:
            raise Exception("Invalid token")
        return username
    except (jwt.ExpiredSignatureError, jwt.InvalidTokenError):
        raise Exception("Invalid or expired token")