# Crown Quest 90

`refer/saju.md`의 체크리스트를 실제 플레이 가능한 웹앱으로 옮긴 버전.

## 로컬 배포

```bash
cd /home/geon/.saju/crown-quest
chmod +x scripts/deploy-local.sh scripts/stop-local.sh
./scripts/deploy-local.sh
```

기본 URL: `http://localhost:4173`

포트 변경:

```bash
./scripts/deploy-local.sh 8080
```

중지:

```bash
./scripts/stop-local.sh
```

## 플레이 방식

1. 날짜/주차/월을 선택한다.
2. 체크 후 `정산 저장` 버튼을 누른다.
3. XP, 레벨, 랭크, 스트릭, 배지를 확인한다.
4. 사용 가능 XP로 보상을 구매한다.

데이터는 브라우저 `localStorage`에 저장된다.

## GitHub Pages

루트 저장소에 포함된 `.github/workflows/pages.yml`가 `crown-quest/` 폴더를 Pages로 배포한다.
