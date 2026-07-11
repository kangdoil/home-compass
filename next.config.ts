import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 같은 네트워크의 휴대폰/다른 기기에서 로컬 개발 서버(LAN IP)로 접속해 테스트할 때 필요
  allowedDevOrigins: ['192.168.219.103'],
};

export default nextConfig;
