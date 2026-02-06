# Crown Quest 90

GitHub Pages 배포용 저장소.

## 구조

- 앱 소스: `crown-quest/`
- 참고 문서(배포 제외): `refer/`

## 로컬 실행

```bash
cd crown-quest
./scripts/deploy-local.sh
```

## GitHub Pages 배포

1. 이 저장소를 GitHub 원격에 push
2. GitHub 저장소 `Settings > Pages`에서 `Build and deployment`를 `GitHub Actions`로 선택
3. `main` 브랜치 push 시 `.github/workflows/pages.yml`가 자동 배포
