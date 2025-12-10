export async function GET(request: Request) {
  // 移除Python API调用，直接返回默认响应
  return Response.json({ message: 'hello world!' });
}

export async function POST(request: Request) {
  // 移除Python API调用，直接返回默认响应
  try {
    const body = await request.json();
    return Response.json({ message: 'hello world!', receivedData: body });
  } catch (error) {
    return Response.json({ message: 'hello world!', error: '请求格式错误' });
  }
}