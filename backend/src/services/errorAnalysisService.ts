export function analyzeError(error: string) {
    if (error.includes("Expected to find element")) {
      return {
        category: "Elemento não encontrado",
        cause: "Seletor inválido ou elemento não renderizado",
        suggestion: "Verifique o data-testid e o carregamento da página"
      };
    }
  
    if (error.includes("Timed out")) {
      return {
        category: "Timeout",
        cause: "Operação demorou mais do que o esperado",
        suggestion: "Avalie aumentar o timeout"
      };
    }
  
    return {
      category: "Desconhecido",
      cause: "Erro não mapeado",
      suggestion: "Enviar para análise da IA"
    };
  }