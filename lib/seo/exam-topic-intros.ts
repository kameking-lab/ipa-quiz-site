const introductions: Readonly<Record<string, string>> = {
  "ip/セキュリティ": "多要素認証、アクセス制御、暗号化、ディジタル署名が何を守るかを整理しましょう。多要素認証は本人確認を強くし、アクセス制御は確認済みの利用者に許す操作を絞ります。暗号化は内容を読まれにくくし、ディジタル署名は改ざんの有無と署名者を確認するために使います。過去問では、設問が挙げる被害と、その被害を減らす対策を対応させてみましょう。",
  "ip/ネットワーク": "DNS、DHCP、ルーター、HTTPプロキシの役割を、ブラウザでページを開く流れに沿って整理しましょう。DHCPで端末に通信に必要な設定を配り、DNSで接続先の名前をIPアドレスに対応付けます。ルーターはIPアドレスを基に別のネットワークへパケットを転送し、HTTPプロキシは端末に代わってWebへの要求と応答を中継します。どの段階で、何を入出力するかを比べて解きましょう。",
};

export function examTopicIntroduction(exam: string, category: string): string | undefined {
  return introductions[`${exam}/${category}`];
}
