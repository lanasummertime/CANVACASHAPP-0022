import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { Provider } from "./components/provider";
import { ProtectedRoute } from "./components/protected-route";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

import Splash from "./pages/splash";
import Home from "./pages/home";
import Produtos from "./pages/produtos";
import Produto from "./pages/produto";
import ComoComecar from "./pages/como-comecar";
import Precos from "./pages/precos";
import FAQ from "./pages/faq";
import Sobre from "./pages/sobre";
import Cadastro from "./pages/cadastro";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Perfil from "./pages/perfil";
import Configuracoes from "./pages/configuracoes";
import MinhasVendas from "./pages/minhas-vendas";
import SobreApp from "./pages/sobre-app";
import Ferramenta from "./pages/ferramenta";
import UsarFerramenta from "./pages/usar-ferramenta";
import CriarProduto from "./pages/criar-produto";
import Admin from "./pages/admin";
import MeusProdutos from "./pages/meus-produtos";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function App() {
  return (
    <Provider>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Splash} />
        <Route path="/home" component={Home} />
        <Route path="/produtos" component={Produtos} />
        <Route path="/produto/:slug" component={Produto} />
        <Route path="/como-comecar" component={ComoComecar} />
        <Route path="/precos" component={Precos} />
        <Route path="/faq" component={FAQ} />
        <Route path="/sobre" component={Sobre} />
        <Route path="/cadastro" component={Cadastro} />
        <Route path="/login" component={Login} />
        <Route path="/dashboard">
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/perfil">
          <ProtectedRoute>
            <Perfil />
          </ProtectedRoute>
        </Route>
        <Route path="/configuracoes">
          <ProtectedRoute>
            <Configuracoes />
          </ProtectedRoute>
        </Route>
        <Route path="/minhas-vendas">
          <ProtectedRoute>
            <MinhasVendas />
          </ProtectedRoute>
        </Route>
        <Route path="/sobre-app">
          <ProtectedRoute>
            <SobreApp />
          </ProtectedRoute>
        </Route>
        <Route path="/ferramenta/:slug/usar">
          <ProtectedRoute>
            <UsarFerramenta />
          </ProtectedRoute>
        </Route>
        <Route path="/criar/:slug">
          <ProtectedRoute>
            <CriarProduto />
          </ProtectedRoute>
        </Route>
        <Route path="/meus-produtos">
          <ProtectedRoute>
            <MeusProdutos />
          </ProtectedRoute>
        </Route>
        <Route path="/admin">
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        </Route>
        <Route path="/ferramenta/:slug">
          <ProtectedRoute>
            <Ferramenta />
          </ProtectedRoute>
        </Route>
        <Route>
          <div className="min-h-screen bg-ink flex flex-col items-center justify-center gap-4 text-center px-5">
            <h1 className="text-5xl font-extrabold text-gradient-gold">404</h1>
            <p className="text-muted">Página não encontrada.</p>
            <a href="/home" className="text-gold underline">Voltar ao início</a>
          </div>
        </Route>
      </Switch>
      {import.meta.env.DEV && <AgentFeedback />}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
