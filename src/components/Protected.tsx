import React from "react";

const Protected: React.FC = () => {
  return (
    <div>
      <h1>Protected Page</h1>
      <p>Esta é uma página protegida. Apenas usuários autenticados podem acessá-la.</p>
    </div>
  );
};

export default Protected;
