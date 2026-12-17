
import mobileAds, {
  RewardedAd,
  RewardedAdEventType,
  AdEventType,
  TestIds,
} from "react-native-google-mobile-ads";
export const offer = "Test reklamı izle • Son 3 hamleyi geri al";
export async function reward() {
  await mobileAds().initialize();
  const ad = RewardedAd.createForAdRequest(TestIds.REWARDED);
  return new Promise((resolve, reject) => {
    let earned = false,
      done = false;
    const off = [];
    function finish(error) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      off.forEach((remove) => remove());
      if (error)
        reject(new Error("Reklam açılamadı. İnternet bağlantını kontrol et."));
      else resolve(earned);
    }
    const timer = setTimeout(() => finish(true), 15000);
    off.push(
      ad.addAdEventListener(RewardedAdEventType.LOADED, () => {
        clearTimeout(timer);
        ad.show().catch(finish);
      }),
    );
    off.push(
      ad.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
        earned = true;
      }),
    );
    off.push(ad.addAdEventListener(AdEventType.CLOSED, () => finish(false)));
    off.push(ad.addAdEventListener(AdEventType.ERROR, finish));
    ad.load();
  });
}
