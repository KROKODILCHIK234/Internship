'use client';

import { useState, useEffect, useMemo } from "react";
import { HeaderTimer } from "@/components/HeaderTimer";
import { TariffCard } from "@/components/TariffCard";
import { BuyButton } from "@/components/BuyButton";
import { Checkbox } from "@/components/Checkbox";
import { useGetTariffsQuery, Tariff } from "@/store/api";

const FALLBACK_TARIFFS: Tariff[] = [
  {
    id: "f347d050-073c-4969-ae91-7346fb35cf72",
    period: "Навсегда",
    price: 5990,
    full_price: 18990,
    is_best: true,
    text: "Всегда быть в форме"
  },
  {
    id: "f347d050-073c-4969-ae91-7346fb35cf72-3",
    period: "3 месяца",
    price: 1990,
    full_price: 3990,
    is_best: false,
    text: "Привести тело в порядок"
  },
  {
    id: "f347d050-073c-4969-ae91-7346fb35cf71",
    period: "1 месяц",
    price: 990,
    full_price: 1690,
    is_best: false,
    text: "Получить первые результаты"
  },
  {
    id: "f347d050-073c-4969-ae91-7346fb35cf70",
    period: "1 неделя",
    price: 690,
    full_price: 990,
    is_best: false,
    text: "Чтобы просто начать"
  }
];

export default function Home() {
  const { data: apiTariffs, isLoading } = useGetTariffsQuery();

  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes (120 seconds)
  const isTimerExpired = timeLeft === 0;

  const tariffs = useMemo(() => {
    const baseData = (Array.isArray(apiTariffs) && apiTariffs.length > 0) ? apiTariffs : FALLBACK_TARIFFS;

    return baseData.map(t => {
      // Figma matching prices + handling expiration logic
      let price = t.price;
      let full_price = t.full_price;
      let text = t.text;

      if (t.period.includes('Навсегда')) { price = 5990; full_price = 18990; text = "Всегда быть в форме"; }
      else if (t.period.includes('3 месяц')) { price = 1990; full_price = 3990; text = "Привести тело в порядок"; }
      else if (t.period.includes('1 месяц')) { price = 990; full_price = 1690; text = "Получить первые результаты"; }
      else if (t.period.includes('1 недел')) { price = 690; full_price = 990; text = "Чтобы просто начать"; }

      // If timer expired, price becomes full_price
      if (isTimerExpired) {
        price = full_price;
      }

      return { ...t, price, full_price, text };
    });
  }, [apiTariffs, isTimerExpired]);

  const [selectedTariffId, setSelectedTariffId] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (tariffs && !selectedTariffId) {
      const best = tariffs.find((t: Tariff) => t.is_best);
      if (best) setSelectedTariffId(best.id);
      else if (tariffs.length > 0) setSelectedTariffId(tariffs[0].id);
    }
  }, [tariffs, selectedTariffId]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleBuy = () => {
    if (!agreed) {
      setHasError(true);
      return;
    }
    setHasError(false);
    alert(`Покупка тарифа: ${selectedTariffId}`);
  };

  const sortedTariffs = useMemo(() => {
    return [...tariffs].sort((a, b) => {
      const getOrder = (period: string) => {
        if (period.includes('Навсегда')) return 1;
        if (period.includes('3 месяц')) return 2;
        if (period.includes('1 месяц')) return 3;
        if (period.includes('1 недел')) return 4;
        return 99;
      };
      return getOrder(a.period) - getOrder(b.period);
    });
  }, [tariffs]);

  return (
    <div className="min-h-screen bg-[#292C32] flex flex-col items-center font-sans overflow-x-hidden">
      <div className="w-full">
        <HeaderTimer timeLeft={timeLeft} />
      </div>
      <main className="w-full max-w-[1100px] flex flex-col relative px-4 md:px-0">

        <div className="flex flex-col items-center py-6 md:py-16">
          <h1 className="text-white text-[24px] md:text-[44px] font-bold text-center mb-6 md:mb-16 tracking-tight leading-tight px-4">
            Выбери подходящий <br className="md:hidden" /> для себя <span className="text-[#FF9B33]">тариф</span>
          </h1>

          <div className="flex flex-col lg:flex-row w-full max-w-[950px] gap-4 md:gap-14 items-center md:items-start">

            <div className="w-full lg:w-[350px] shrink-0 flex justify-center order-1 lg:order-1 relative min-h-[300px] md:min-h-[400px]">
              <img
                src="/man-placeholder.png"
                alt="Fitness Model"
                className="w-full max-w-[280px] md:max-w-[420px] lg:max-w-[420px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-10 lg:translate-x-4 lg:translate-y-6"
              />
            </div>

            <div className="w-full flex-1 order-2 lg:order-2 flex flex-col">

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-6">
                {isLoading && !tariffs.length && <div className="text-white col-span-full text-center py-10">Загрузка...</div>}

                {sortedTariffs.map((tariff) => {
                  const discount = isTimerExpired ? 0 : Math.round(100 - (tariff.price / tariff.full_price * 100));
                  return (
                    <TariffCard
                      key={tariff.id}
                      {...tariff}
                      discount={discount}
                      isSelected={selectedTariffId === tariff.id}
                      isTimerExpired={isTimerExpired}
                      onClick={() => setSelectedTariffId(tariff.id)}
                    />
                  );
                })}
              </div>

              <div className="bg-[#2D2F33] rounded-[20px] py-4 px-5 mb-6 md:mb-8 flex items-center gap-3">
                <span className="text-[#FF9B33] font-bold text-[22px] leading-none mb-1">!</span>
                <p className="text-gray-300 text-[13px] md:text-[14px] leading-tight pr-4">
                  Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц
                </p>
              </div>

              <div className="mb-6">
                <Checkbox
                  checked={agreed}
                  onChange={(e) => { setAgreed(e.target.checked); if (e.target.checked) setHasError(false); }}
                  hasError={hasError}
                  label={
                    <span className="text-[12px] md:text-[13px] text-gray-500 leading-tight block ml-1 text-left">
                      Я согласен с <a href="#" className="underline hover:text-white transition-colors">офертой рекуррентных платежей</a> и <a href="#" className="underline hover:text-white transition-colors">Политикой конфиденциальности</a>
                    </span>
                  }
                />
              </div>

              <div className="mb-6">
                <BuyButton onClick={handleBuy} errorState={hasError && !agreed} />
              </div>

              <p className="text-[#5B5E66] text-[10px] text-center leading-[1.4] max-w-[450px] mx-auto px-4">
                Нажимая кнопку "Купить", Пользователь соглашается на разовое списание денежных средств для
                получения пожизненного доступа к приложению. Пользователь соглашается, что данные кредитной/
                дебетовой карты будут сохранены для осуществления покупок дополнительных услуг сервиса в
                случае желания пользователя.
              </p>

            </div>
          </div>

          <div className="w-full max-w-[950px] mt-10 md:mt-24 border border-[#42454A] rounded-[24px] p-6 md:p-8 bg-transparent text-center md:text-left">
            <div className="inline-block px-5 py-2 rounded-full border border-[#00C464] mb-4">
              <span className="text-[#00C464] text-[14px] md:text-[15px] font-medium tracking-wide">гарантия возврата 30 дней</span>
            </div>
            <p className="text-gray-300 text-[14px] md:text-[15px] leading-relaxed px-4 md:px-0">
              Мы уверены, что наш план сработает для тебя и ты увидишь видимые результаты уже через
              4 недели! Мы даже готовы полностью вернуть твои деньги в течение 30 дней с момента
              покупки, если ты не получишь видимых результатов.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}
