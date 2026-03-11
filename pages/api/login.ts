import type { NextApiRequest, NextApiResponse } from "next"

type ResponseData = {
  success: boolean
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {

  if (req.method !== "POST") {
    return res.status(405).json({ success: false })
  }

  const { password } = req.body as { password?: string }

  if (!password) {
    return res.status(400).json({ success: false })
  }

  if (password === process.env.TERMINAL_PASSWORD) {
    return res.status(200).json({ success: true })
  }

  return res.status(401).json({ success: false })

}