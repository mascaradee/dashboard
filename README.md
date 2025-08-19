# 나만의 대시보드 만들기 

## 환경설정
- React
- Typescript
- Tailwind CSS
- Nextjs(프레임웍)


### 프로젝트 생성

```
 yarn create next-app dashboard --app --typescript
```

#### yarn 세팅
- 이럼 yarn 버전때문에 의존성 추가가 안된다. 아래 순서로

1. `package.json` 추가

```
  "packageManager": "yarn@4.9.2"
```

2. `yarn` 환경세팅
- `.yarn`, `.pnp.cjs` 생성 

```
yarn init
```

3. 위 명령으로 초기화 된 `package.json`의 기존 내용(`dependency` 등) 되살리고 

4. `yarn` 설치

```
yarn
```

5. `.yarnrc.yml` 추가
- `yarn` 설정파일로 프로젝트별 설정을 할 수 있음 
- 위 명령러까지 했는데도 의존성추가가 안되면 `.yarnrc.yml` 추가 후 다시 `yarn` 명령
- `yarn` 버전 업이 되면서 `pnp`가 지원이 됐는데 `node_moduels` 사용하려면 위 파일에 설정이 필요함. 
- 아직 `pnp` 사용은....


### 의존성 추가

```angular2html
yarn add daisyui
yarn add cheerio axios
```


## 프로젝트 구조

```
/app
  /dashboard
    page.tsx       // 메인 대시보드
    /components
      JobScraper.tsx
      WeatherCard.tsx
      FlipClock.tsx
      TodoList.tsx
  /api
    /jobs
      route.ts
/types
  job.d.ts  ← 여기에 공통 타입 정의
```
