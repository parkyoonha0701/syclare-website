const footerLinks: { heading: string; body: string | null; href: string }[] = [
  { heading: 'COMPANY', body: ' / 회사소개', href: '#' },
  { heading: 'BOUTIQUE', body: ' 방문예약', href: '#' },
  { heading: 'CARE SERVICE / 제품취급방법', body: null, href: '#' },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="py-16 md:py-20 px-8 md:px-16">
        <div className="max-w-[1600px] mx-auto">
          {/* Top footer links */}
          <div className="flex flex-col md:flex-row md:justify-between gap-10 md:gap-12 mb-16 md:mb-20">
            <div className="flex flex-col gap-3 text-left">
              {footerLinks.map((item) => (
                <p key={item.heading} className="text-[13px]">
                  <a
                    href={item.href}
                    className="tracking-[0.18em] uppercase text-neutral-900 hover:opacity-50 transition-opacity duration-200"
                  >
                    {item.heading}
                  </a>
                  {item.body && <span className="text-neutral-600">{item.body}</span>}
                </p>
              ))}
            </div>

            <div className="flex flex-col gap-3 text-left">
              <p className="text-[13px] tracking-[0.18em] text-neutral-900">
                고객센터 <span className="text-neutral-600 tracking-normal">02-707-1203</span>
              </p>
              <p className="text-[13px] text-neutral-600">평일 10:00 - 12:00 | 13:00 - 17:00</p>
              <p className="text-[13px] text-neutral-600">
                이메일{' '}
                <a href="mailto:info@syclare.com" className="hover:opacity-60 transition-opacity">
                  info@syclare.com
                </a>
              </p>
            </div>
          </div>

          {/* Company information + legal notice + copyright */}
          <div className="border-t border-neutral-200 pt-8 md:pt-10">
            <p className="text-[13px] text-neutral-600" style={{ lineHeight: 1.9 }}>
              티디인터내셔널(주) | 대표자 : 최유정 | 개인정보관리책임자 : 김강민 | 주소 : 서울시 용산구 청파로 40 삼구빌딩 1401호 | 사업자등록번호 :
              403-87-03539 | 통신판매신고번호 xxxxxxxxx |{' '}
              <a href="#" className="hover:opacity-60 transition-opacity">
                이용약관
              </a>{' '}
              |{' '}
              <a href="#" className="hover:opacity-60 transition-opacity">
                개인정보처리방침
              </a>
            </p>

            <p className="mt-3 text-[13px] text-neutral-600" style={{ lineHeight: 1.9 }}>
              SYCLARE의 브랜드명 및 제품들은 특허청을 통하여 국내를 포함하여 전 세계에 등록되어 있으며, SYCLARE의 허락 없이 브랜드명 또는 제품의 디자인을
              도용할 시에는 상표법과 디자인보호법에 의해 부정경쟁방지법 위반으로 처벌될 수 있음을 알려드립니다.
            </p>

            <p className="mt-4 text-[13px] tracking-[0.12em] uppercase text-neutral-600" style={{ lineHeight: 1.9 }}>
              © TD International All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
