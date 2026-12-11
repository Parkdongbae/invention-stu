const l=`/**
 * 발명 도우미 - 구글시트 연동 스크립트
 * 1. Google Sheets에서 확장 프로그램 > Apps Script 열기
 * 2. 아래 코드 전체를 붙여넣기
 * 3. 배포 > 새 배포 > 유형: 웹앱
 *    - 실행: 나 / 액세스 권한: 모든 사용자
 * 4. 생성된 웹앱 URL을 발명 도우미 '교사용' 설정에 붙여넣기
 */
function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = (body.classCode || 'CLASS') + '_' + (body.sheet || 'data');

    if (body.action === 'list') {
      var rows = [];
      var target = ss.getSheetByName(sheetName);
      if (target) {
        var data = target.getDataRange().getValues();
        for (var i = 1; i < data.length; i++) {
          rows.push({
            ts: String(data[i][0]), type: String(data[i][1]),
            studentId: String(data[i][2]), studentName: String(data[i][3]),
            className: String(data[i][4]), title: String(data[i][5]),
            payload: String(data[i][6])
          });
        }
      }
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, rows: rows }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      sheet.appendRow(['제출시각', '분류', '학번', '이름', '학급', '제목', '데이터(JSON)']);
    }
    sheet.appendRow([
      new Date(), body.type || '', body.studentId || '', body.studentName || '',
      body.className || '', body.title || '', JSON.stringify(body.payload || {})
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput('발명 도우미 연동 준비 완료');
}`;function u(r){const t=r.trim();return/^https:\/\//.test(t)?/docs\.google\.com\/spreadsheets/.test(t)?'구글시트 주소가 아니라, Apps Script에서 "배포"로 만든 웹앱 URL을 넣어야 해요.':/script\.google\.com\/(home|d\/)/.test(t)||/\/edit(\?|#|$)/.test(t)?'Apps Script 편집기 주소예요. 배포 > 새 배포 후 나오는 "웹앱 URL"(…/exec)을 넣어 주세요.':/script\.google\.com\/macros\/.+\/dev(\?|$)/.test(t)?"…/dev 로 끝나는 테스트 주소예요. 배포 > 새 배포로 만든 …/exec 주소를 넣어 주세요.":/script\.google\.com/.test(t)&&!/\/exec(\?|$)/.test(t)?'웹앱 URL은 …/exec 로 끝나야 해요. 배포 화면의 "웹앱 URL"을 그대로 복사해 주세요.':null:"URL은 https:// 로 시작해야 해요."}async function d(r,t){if(!/failed to fetch|networkerror|load failed/i.test(t))return{error:t};const a=u(r);if(a)return{error:a,kind:"config"};try{return await fetch(r,{method:"GET",mode:"no-cors",cache:"no-store"}),{kind:"config",error:'웹앱 접근 권한이 없거나 URL이 틀렸어요. Apps Script에서 배포 > 배포 관리 > ✏️ 수정 > "액세스 권한: 모든 사용자"(Anyone)로 바꾸고 "새 버전"으로 다시 배포해 주세요. (학교 계정은 "도메인 내 모든 사용자"만 보이면 개인 Gmail 계정으로 만들어야 해요)'}}catch{return{kind:"network",error:"구글 서버에 연결할 수 없어요. 인터넷 연결이나 학교 방화벽(script.google.com 차단 여부)을 확인해 주세요."}}}async function p(r,t,a=2e4){const s=new AbortController,n=setTimeout(()=>s.abort(),a);try{const o=await fetch(r,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(t),signal:s.signal,redirect:"follow"});if(!o.ok)return{ok:!1,error:`HTTP ${o.status}`};const e=await o.text();try{return JSON.parse(e)}catch{return{ok:!0}}}catch(o){const e=o instanceof Error?o.message:String(o);return s.signal.aborted?{ok:!1,error:"시간 초과"}:{ok:!1,...await d(r,e)}}finally{clearTimeout(n)}}async function f(r,t,a="data",s=3e4){const n=new AbortController,o=setTimeout(()=>n.abort(),s);try{const e=await fetch(r,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"list",classCode:t,sheet:a}),signal:n.signal,redirect:"follow"});if(!e.ok)return{ok:!1,error:`HTTP ${e.status}`};const i=await e.text(),c=JSON.parse(i);return{ok:c.ok,rows:Array.isArray(c.rows)?c.rows:[],error:c.error}}catch(e){const i=e instanceof Error?e.message:String(e);return n.signal.aborted?{ok:!1,error:"시간 초과"}:{ok:!1,...await d(r,i)}}finally{clearTimeout(o)}}export{l as G,f as a,u as c,p as g};
