import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, AlertTriangle, CheckCircle2, Search, Plus, Eye, Filter, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface WorkOrdersMobileProps {
  customerId: string;
}

export default function WorkOrdersMobile({ customerId }: WorkOrdersMobileProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("todas");
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: workOrders, isLoading, refetch } = useQuery({
    queryKey: ["/api/customers", customerId, "work-orders"],
    enabled: !!customerId,
  });

  const { data: zones } = useQuery({
    queryKey: ["/api/customers", customerId, "zones"],
    enabled: !!customerId,
  });

  const handleRefresh = () => {
    refetch();
    setLastUpdate(new Date());
    toast({ title: "Atualizado!" });
  };

  const filteredWorkOrders = (workOrders as any[])?.filter((wo: any) => {
    const matchesStatus = statusFilter === "todas" || wo.status === statusFilter;
    const matchesSearch = wo.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         wo.number?.toString().includes(searchTerm);
    return matchesStatus && matchesSearch;
  }) || [];

  const totalAbertas = (workOrders as any[])?.filter((wo: any) => 
    wo.status === 'aberta' || wo.status === 'atrasada'
  ).length || 0;
  
  const totalVencidas = (workOrders as any[])?.filter((wo: any) => 
    wo.status === 'vencida'
  ).length || 0;
  
  const totalConcluidas = (workOrders as any[])?.filter((wo: any) => 
    wo.status === 'concluida'
  ).length || 0;

  const getZoneName = (zoneId: string) => {
    const zone = (zones as any[])?.find((z: any) => z.id === zoneId);
    return zone?.name || "N/A";
  };

  const getStatusBadge = (status: string, id?: string) => {
    const testId = id ? `badge-status-${status}-${id}` : `badge-status-${status}`;
    switch (status) {
      case "vencida":
        return <Badge className="bg-red-500 text-white text-xs" data-testid={testId}>Vencida</Badge>;
      case "concluida":
        return <Badge className="bg-green-500 text-white text-xs" data-testid={testId}>Concluída</Badge>;
      case "cancelada":
        return <Badge className="bg-gray-500 text-white text-xs" data-testid={testId}>Cancelada</Badge>;
      default:
        return <Badge className="bg-blue-500 text-white text-xs" data-testid={testId}>Aberta</Badge>;
    }
  };

  const getPriorityBadge = (priority: string, id?: string) => {
    const testId = id ? `badge-priority-${priority}-${id}` : `badge-priority-${priority}`;
    switch (priority) {
      case "critica":
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 text-xs" data-testid={testId}>Crítica</Badge>;
      case "alta":
        return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200 text-xs" data-testid={testId}>Alta</Badge>;
      case "media":
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 text-xs" data-testid={testId}>Média</Badge>;
      default:
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200 text-xs" data-testid={testId}>Baixa</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 space-y-4">
        <div className="animate-pulse space-y-3">
          {[1,2,3].map(i => (
            <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header com atualização */}
      <div className="bg-white border-b p-4 space-y-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600" data-testid="text-last-update">
            Última atualização: {lastUpdate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleRefresh}
            className="flex items-center gap-2"
            data-testid="button-refresh"
          >
            <RefreshCw className="w-4 h-4" />
            Atualizar
          </Button>
        </div>

        {/* Busca */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Buscar por ID ou descrição..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-search"
          />
        </div>

        {/* Filtro */}
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full" data-testid="select-status-filter">
            <SelectValue placeholder="Filtrar por status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todas" data-testid="select-item-status-todas">Todas</SelectItem>
            <SelectItem value="aberta" data-testid="select-item-status-aberta">Abertas</SelectItem>
            <SelectItem value="vencida" data-testid="select-item-status-vencida">Vencidas</SelectItem>
            <SelectItem value="concluida" data-testid="select-item-status-concluida">Concluídas</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Cards */}
      <div className="p-4 grid grid-cols-3 gap-3">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 border-0 shadow-lg" data-testid="card-stats-abertas">
          <CardContent className="p-4 text-center">
            <Clock className="w-6 h-6 text-white mx-auto mb-2" />
            <p className="text-2xl font-bold text-white" data-testid="text-count-abertas">{totalAbertas}</p>
            <p className="text-xs text-white/80">Abertas</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 border-0 shadow-lg" data-testid="card-stats-vencidas">
          <CardContent className="p-4 text-center">
            <AlertTriangle className="w-6 h-6 text-white mx-auto mb-2" />
            <p className="text-2xl font-bold text-white" data-testid="text-count-vencidas">{totalVencidas}</p>
            <p className="text-xs text-white/80">Vencidas</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 border-0 shadow-lg" data-testid="card-stats-concluidas">
          <CardContent className="p-4 text-center">
            <CheckCircle2 className="w-6 h-6 text-white mx-auto mb-2" />
            <p className="text-2xl font-bold text-white" data-testid="text-count-concluidas">{totalConcluidas}</p>
            <p className="text-xs text-white/80">Concluídas</p>
          </CardContent>
        </Card>
      </div>

      {/* Lista de OS */}
      <div className="p-4 space-y-3">
        <h2 className="text-lg font-semibold mb-3">Ordens de Serviço</h2>
        {filteredWorkOrders.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-gray-500">
              Nenhuma ordem de serviço encontrada
            </CardContent>
          </Card>
        ) : (
          filteredWorkOrders.map((wo: any) => (
            <Card key={wo.id} className="hover:shadow-md transition-shadow" data-testid={`card-workorder-${wo.id}`}>
              <CardContent className="p-4">
                <div className="space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-mono text-sm font-semibold text-blue-600" data-testid={`text-workorder-number-${wo.id}`}>
                        #{wo.number || wo.id?.slice(0, 3)}
                      </p>
                      <p className="font-medium text-gray-900 mt-1" data-testid={`text-workorder-title-${wo.id}`}>
                        {wo.title || 'Sem título'}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {getStatusBadge(wo.status, wo.id)}
                    </div>
                  </div>

                  {/* Detalhes */}
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-gray-500 text-xs">Tipo</p>
                      <p className="font-medium" data-testid={`text-workorder-type-${wo.id}`}>
                        {wo.orderType === 'programada' ? 'Programada' : 
                         wo.orderType === 'corretiva_interna' ? 'Corretiva' : 'Pública'}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">Prioridade</p>
                      <div className="mt-0.5">
                        {getPriorityBadge(wo.priority, wo.id)}
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">Local</p>
                      <p className="font-medium" data-testid={`text-workorder-zone-${wo.id}`}>
                        {getZoneName(wo.zoneId)}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">Agendado</p>
                      <p className="font-medium text-blue-600" data-testid={`text-workorder-date-${wo.id}`}>
                        {wo.scheduledDate ? new Date(wo.scheduledDate).toLocaleDateString('pt-BR') : '-'}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
