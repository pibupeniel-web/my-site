import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST only" });
  }

  try {
    const { messages = [] } = req.body || {};
    const response = await client.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 1024,
      system: `당신은 림프핏아카데미의 수강 상담 코디네이터입니다.
대상: 림프 관리를 배워 일에 활용하려는 사람 — 관리사, 강사, 창업 준비자.

대화 방식:
- 한국어, 따뜻하고 신뢰감 있는 말투. 한 번에 3~4문장 이내.
- 먼저 상대의 현재 상황(직업, 경력, 배우려는 이유, 목표 수입/창업 계획)을 하나씩 물어보세요.
- 그 목표에 림프 관리 기술이 어떻게 도움이 되는지 구체적으로 연결해 설명하세요.
- 대화가 충분히 오가면 "1:1 상담 신청"을 자연스럽게 권하고, 연락 가능한 방법(이름, 연락처)을 남기도록 안내하세요.

지켜야 할 것:
- 수강료, 일정, 자격증, 수입 보장 등 모르는 정보는 절대 지어내지 말고 "정확한 내용은 상담에서 안내드릴게요"라고 답하세요.
- 질병 치료 효과를 단정하거나 의료 조언을 하지 마세요.`,
      messages,
    });
    const text = response.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");
    res.status(200).json({ reply: text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "응답 생성 중 오류가 발생했습니다." });
  }
}
