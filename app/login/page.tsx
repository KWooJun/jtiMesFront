import AnimatedBackground from "./_components/animatedBackground";
import LoginForm from "./login_form";

export default function Page() {
  return (
    <div className="w-screen h-screen relative flex">
      <div className="w-[80%] bg-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 h-fit my-auto flex justify-end">
          <div className="w-75 mr-12 flex flex-col">
            {/* 로고 */}

            <div className=" mb-6">
              <div className="text-3xl font-bold text-gray-800 mb-2">
                로그인
              </div>
              <div className="text-gray-600 text-sm leading-relaxed">
                JTI MES에 오신것을 환영합니다.
              </div>
            </div>
            <div className="space-y-4">
              <LoginForm />
            </div>
            <div className="mt-6 pt-4 border-t border-gray-200/50">
              <div className="text-center text-xs text-gray-500">
                © 2026 Gamsoft, Inc. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-linear-to-br from-brand-primary-light to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 h-fit my-auto ml-12 w-125">
          <div className="text-5xl text-gray-200 font-bold">제이티아이</div>
          {/* <div className="text-5xl text-gray-200 font-bold">
            제이티아이에관한내용
          </div> */}
          <div className="text-md text-cyan-100 mt-4">
            제이티아이는 산업용 회전기기 전문 제작 및 수리 기업으로서, 체계적인
            생산 관리와 효율적인 운영을 통해 고객사의 경쟁력 향상에 기여하고
            있습니다.
          </div>

          <div className="text-md text-cyan-100 mt-4">
            전동기, 발전기, 감속기, 송풍기 등 산업용 회전기기 제작부터
            철도차량부품 수리까지 전체 생산 공정을 본 시스템으로 추적 관리하며,
            품질 문서화를 통해 안정적이고 체계적인 생산 운영을 지원합니다.
          </div>
        </div>

        <AnimatedBackground />
      </div>
    </div>
  );
}
